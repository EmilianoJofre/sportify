module Api
  module V1
    class NutritionPlansController < BaseController
      before_action :set_nutrition_plan, only: %i[show update destroy activate deactivate]
      before_action :ensure_nutrition_access!, only: %i[create update destroy activate deactivate]

      def index
        plans = current_user.player? ? NutritionPlan.where(player_id: current_player&.id) : NutritionPlan.includes(player: :user).recent_first
        plans = plans.where(player_id: params[:player_id]) if params[:player_id].present? && !current_user.player?
        plans = plans.where(active: boolean_param(:active)) if params.key?(:active)

        render_collection(plans, each_serializer: NutritionPlanSerializer)
      end

      def show
        return unless authorize_player_access!(@nutrition_plan.player, privileged_roles: %i[admin coach nutritionist])

        render_resource(@nutrition_plan, serializer: NutritionPlanSerializer)
      end

      def create
        plan = nil

        NutritionPlan.transaction do
          deactivate_existing_plans if boolean_param(:active)
          plan = NutritionPlan.create!(nutrition_plan_params.merge(created_by: current_user))
        end

        render json: { data: serialize_resource(plan, serializer: NutritionPlanSerializer) }, status: :created
      end

      def update
        NutritionPlan.transaction do
          deactivate_existing_plans(@nutrition_plan.player_id) if boolean_param(:active)
          @nutrition_plan.update!(nutrition_plan_params)
        end

        render_resource(@nutrition_plan, serializer: NutritionPlanSerializer)
      end

      def destroy
        @nutrition_plan.destroy!
        render_success("Nutrition plan deleted successfully.")
      end

      def activate
        NutritionPlan.transaction do
          deactivate_existing_plans(@nutrition_plan.player_id)
          @nutrition_plan.update!(active: true)
        end

        render_resource(@nutrition_plan, serializer: NutritionPlanSerializer)
      end

      def deactivate
        @nutrition_plan.update!(active: false)
        render_resource(@nutrition_plan, serializer: NutritionPlanSerializer)
      end

      private

      def set_nutrition_plan
        @nutrition_plan = NutritionPlan.find(params[:id])
      end

      def deactivate_existing_plans(player_id = nutrition_plan_params[:player_id] || @nutrition_plan&.player_id)
        NutritionPlan.where(player_id: player_id).update_all(active: false)
      end

      def nutrition_plan_params
        params.fetch(:nutrition_plan, params).permit(
          :player_id, :start_date, :end_date, :daily_calories, :daily_protein_g,
          :daily_carbs_g, :daily_fats_g, :restrictions, :notes, :active, meal_plan: {}
        )
      end
    end
  end
end
