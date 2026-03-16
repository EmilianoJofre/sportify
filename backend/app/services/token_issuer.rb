class TokenIssuer
  ACCESS_TTL = 24.hours
  REFRESH_TTL = 14.days

  class << self
    def issue_for(user)
      refresh_token_jti = SecureRandom.uuid
      user.update!(refresh_token_jti: refresh_token_jti)

      {
        access_token: JsonWebToken.encode(access_payload(user), expires_at: ACCESS_TTL.from_now),
        refresh_token: JsonWebToken.encode(refresh_payload(user, refresh_token_jti), expires_at: REFRESH_TTL.from_now),
        expires_at: ACCESS_TTL.from_now.iso8601
      }
    end

    def refresh!(token)
      payload = JsonWebToken.decode(token)
      raise JsonWebToken::Error, "Invalid refresh token." unless payload[:type] == "refresh"

      user = User.active.find(payload[:user_id])
      unless ActiveSupport::SecurityUtils.secure_compare(user.refresh_token_jti.to_s, payload[:jti].to_s)
        raise JsonWebToken::Error, "Refresh token has been revoked."
      end

      issue_for(user)
    end

    private

    def access_payload(user)
      {
        user_id: user.id,
        type: "access",
        role: user.role
      }
    end

    def refresh_payload(user, jti)
      {
        user_id: user.id,
        type: "refresh",
        jti: jti
      }
    end
  end
end
