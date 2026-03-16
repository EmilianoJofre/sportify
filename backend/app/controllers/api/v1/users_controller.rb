module Api
  module V1
    class UsersController < BaseController
      before_action :set_user, only: %i[show update destroy toggle_active]
      before_action :ensure_admin!, only: %i[index create destroy toggle_active]
      before_action :authorize_self_or_admin!, only: %i[show update]

      def index
        users = User.ordered
        users = users.where(role: params[:role]) if params[:role].present?
        users = users.where(active: boolean_param(:active)) if params.key?(:active)

        render_collection(users, each_serializer: UserSerializer)
      end

      def show
        render_resource(@user, serializer: UserSerializer)
      end

      def create
        user = nil

        User.transaction do
          user = User.new(admin_user_params)
          user.active = true if user.active.nil?
          user.save!
          upsert_player_profile(user)
        end

        render json: { data: serialize_resource(user, serializer: UserSerializer) }, status: :created
      end

      def update
        User.transaction do
          @user.update!(permitted_update_params)
          upsert_player_profile(@user)
        end

        render_resource(@user, serializer: UserSerializer)
      end

      def destroy
        return render json: { error: "You cannot delete your own account." }, status: :unprocessable_entity if @user == current_user

        @user.destroy!
        render_success("User deleted successfully.")
      end

      def toggle_active
        @user.update!(active: !@user.active)
        render_resource(@user, serializer: UserSerializer)
      end

      private

      def set_user
        @user = User.find(params[:id])
      end

      def authorize_self_or_admin!
        require_admin_or_same_user!(@user)
      end

      def admin_user_params
        user_payload.permit(:email, :password, :password_confirmation, :role, :first_name, :last_name, :phone, :active)
      end

      def self_user_params
        user_payload.permit(:email, :password, :password_confirmation, :first_name, :last_name, :phone)
      end

      def permitted_update_params
        current_user.admin? ? admin_user_params : self_user_params
      end

      def player_payload
        raw = user_payload[:player_attributes] || {}
        ActionController::Parameters.new(raw).permit(
          :jersey_number, :position, :date_of_birth, :height, :weight, :blood_type,
          :emergency_contact_name, :emergency_contact_phone, :contract_start_date, :contract_end_date, :photo_url
        )
      end

      def upsert_player_profile(user)
        return if player_payload.blank?

        player = user.player_profile || user.build_player_profile
        player.assign_attributes(player_payload)
        player.save!
      end

      def user_payload
        params.fetch(:user, ActionController::Parameters.new)
      end
    end
  end
end
