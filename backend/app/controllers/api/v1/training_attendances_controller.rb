module Api
  module V1
    class TrainingAttendancesController < BaseController
      before_action :set_training_session
      before_action :set_training_attendance, only: :update
      before_action :ensure_coach_access!, only: %i[create update]

      def index
        render_collection(@training_session.training_attendances.includes(player: :user), each_serializer: TrainingAttendanceSerializer)
      end

      def create
        attendance = @training_session.training_attendances.create!(training_attendance_params)
        render json: { data: serialize_resource(attendance, serializer: TrainingAttendanceSerializer) }, status: :created
      end

      def update
        @training_attendance.update!(training_attendance_params)
        render_resource(@training_attendance, serializer: TrainingAttendanceSerializer)
      end

      private

      def set_training_session
        @training_session = TrainingSession.find(params[:training_session_id])
      end

      def set_training_attendance
        @training_attendance = @training_session.training_attendances.find(params[:id])
      end

      def training_attendance_params
        params.fetch(:training_attendance, params).permit(:player_id, :attended, :performance_rating, :notes)
      end
    end
  end
end
