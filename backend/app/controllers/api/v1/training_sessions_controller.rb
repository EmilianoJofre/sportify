module Api
  module V1
    class TrainingSessionsController < BaseController
      before_action :set_training_session, only: %i[show update destroy]
      before_action :ensure_coach_access!, only: %i[create update destroy]

      def index
        sessions = TrainingSession.includes(:team).recent_first
        sessions = sessions.where(team_id: params[:team_id]) if params[:team_id].present?
        sessions = sessions.where(session_type: params[:session_type]) if params[:session_type].present?
        sessions = sessions.where(intensity: params[:intensity]) if params[:intensity].present?

        render_collection(sessions, each_serializer: TrainingSessionSerializer)
      end

      def show
        render_resource(@training_session, serializer: TrainingSessionSerializer)
      end

      def create
        training_session = TrainingSession.create!(training_session_params.merge(created_by: current_user))
        render json: { data: serialize_resource(training_session, serializer: TrainingSessionSerializer) }, status: :created
      end

      def update
        @training_session.update!(training_session_params)
        render_resource(@training_session, serializer: TrainingSessionSerializer)
      end

      def destroy
        @training_session.destroy!
        render_success("Training session deleted successfully.")
      end

      private

      def set_training_session
        @training_session = TrainingSession.find(params[:id])
      end

      def training_session_params
        params.fetch(:training_session, params).permit(
          :team_id, :session_date, :duration_minutes, :session_type, :intensity, :description
        )
      end
    end
  end
end
