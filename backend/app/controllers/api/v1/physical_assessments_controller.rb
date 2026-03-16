module Api
  module V1
    class PhysicalAssessmentsController < BaseController
      before_action :set_assessment, only: %i[show update destroy]
      before_action :ensure_medical_access!, only: %i[create update destroy]

      def index
        assessments = current_user.player? ? PhysicalAssessment.where(player_id: current_player&.id) : PhysicalAssessment.includes(player: :user).recent_first
        assessments = assessments.where(player_id: params[:player_id]) if params[:player_id].present? && !current_user.player?
        assessments = assessments.where("assessment_date >= ?", params[:date_from]) if params[:date_from].present?
        assessments = assessments.where("assessment_date <= ?", params[:date_to]) if params[:date_to].present?

        render_collection(assessments, each_serializer: PhysicalAssessmentSerializer)
      end

      def show
        return unless authorize_player_access!(@assessment.player, privileged_roles: %i[admin coach medical_staff])

        render_resource(@assessment, serializer: PhysicalAssessmentSerializer)
      end

      def create
        assessment = PhysicalAssessment.create!(physical_assessment_params.merge(assessed_by: current_user))
        render json: { data: serialize_resource(assessment, serializer: PhysicalAssessmentSerializer) }, status: :created
      end

      def update
        @assessment.update!(physical_assessment_params)
        render_resource(@assessment, serializer: PhysicalAssessmentSerializer)
      end

      def destroy
        @assessment.destroy!
        render_success("Physical assessment deleted successfully.")
      end

      private

      def set_assessment
        @assessment = PhysicalAssessment.find(params[:id])
      end

      def physical_assessment_params
        params.fetch(:physical_assessment, params).permit(
          :player_id, :assessment_date, :weight, :body_fat_percentage, :muscle_mass_percentage,
          :vo2_max, :speed_test, :vertical_jump, :flexibility_score, :notes
        )
      end
    end
  end
end
