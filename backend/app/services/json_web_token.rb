class JsonWebToken
  class Error < StandardError; end

  ALGORITHM = "HS256"

  class << self
    def encode(payload, expires_at:)
      JWT.encode(payload.merge(exp: expires_at.to_i), secret_key, ALGORITHM)
    end

    def decode(token)
      body = JWT.decode(token, secret_key, true, algorithm: ALGORITHM).first
      HashWithIndifferentAccess.new(body)
    rescue JWT::ExpiredSignature
      raise Error, "Your session has expired. Please sign in again."
    rescue JWT::DecodeError
      raise Error, "Invalid authentication token."
    end

    private

    def secret_key
      ENV["JWT_SECRET"].presence || Rails.application.secret_key_base
    end
  end
end
