module Api
  module V1
    class AuthenticationController < ApplicationController
      before_action :authenticate_user!, only: :me

      def login
        user = User.find_by(email: login_params[:email].to_s.downcase)

        unless user&.authenticate(login_params[:password]) && user.active?
          return render_unauthorized("Invalid email or password.")
        end

        render_auth_payload(user)
      end

      def register
        user = nil

        User.transaction do
          user = User.new(register_user_params.merge(role: :player, active: true))
          user.save!

          player_attributes = register_player_params
          user.create_player_profile!(player_attributes)
        end

        render_auth_payload(user, status: :created)
      end

      def refresh
        tokens = TokenIssuer.refresh!(refresh_token)
        user = User.active.find(JsonWebToken.decode(tokens[:access_token])[:user_id])

        render json: {
          data: {
            user: serialize_resource(user, serializer: UserSerializer),
            player: user.player_profile ? serialize_resource(user.player_profile, serializer: PlayerSerializer) : nil
          },
          meta: tokens
        }
      end

      def me
        render json: {
          data: {
            user: serialize_resource(@current_user, serializer: UserSerializer),
            player: @current_user.player_profile ? serialize_resource(@current_user.player_profile, serializer: PlayerSerializer) : nil
          }
        }
      end

      private

      def render_auth_payload(user, status: :ok)
        tokens = TokenIssuer.issue_for(user)

        render json: {
          data: {
            user: serialize_resource(user, serializer: UserSerializer),
            player: user.player_profile ? serialize_resource(user.player_profile, serializer: PlayerSerializer) : nil
          },
          meta: tokens
        }, status: status
      end

      def login_params
        auth_payload.permit(:email, :password)
      end

      def register_user_params
        auth_payload.permit(:email, :password, :password_confirmation, :first_name, :last_name, :phone)
      end

      def register_player_params
        raw = auth_payload[:player_attributes]
        player_payload = raw.is_a?(ActionController::Parameters) ? raw : ActionController::Parameters.new(raw || {})

        player_payload.permit(
          :jersey_number, :position, :date_of_birth, :height, :weight, :blood_type,
          :emergency_contact_name, :emergency_contact_phone, :contract_start_date, :contract_end_date, :photo_url
        )
      end

      def refresh_token
        params[:refresh_token].presence || extracted_token
      end

      def auth_payload
        params[:authentication].is_a?(ActionController::Parameters) ? params[:authentication] : params
      end
    end
  end
end
