module Api
  module V1
    class BaseController < ApplicationController
      before_action :authenticate_user!
      after_action :reset_current

      private

      def reset_current
        Current.reset
      end

      def ensure_admin!
        require_roles!(:admin)
      end

      def ensure_coach_access!
        require_roles!(:admin, :coach)
      end

      def ensure_medical_access!
        require_roles!(:admin, :medical_staff)
      end

      def ensure_nutrition_access!
        require_roles!(:admin, :nutritionist)
      end

      def authorize_player_access!(player, privileged_roles: %i[admin coach nutritionist medical_staff])
        return true if current_user && privileged_roles.map(&:to_s).include?(current_user.role)

        require_admin_or_same_player!(player)
      end

      def boolean_param(name)
        ActiveModel::Type::Boolean.new.cast(params[name])
      end
    end
  end
end
