module Api
  module V1
    class InjuryRecordsController < BaseController
      before_action :set_injury_record, only: %i[show update destroy mark_recovered]
      before_action :ensure_medical_access!, only: %i[create update destroy mark_recovered]

      def index
        injuries = current_user.player? ? InjuryRecord.where(player_id: current_player&.id) : InjuryRecord.includes(player: :user).recent_first
        injuries = injuries.where(player_id: params[:player_id]) if params[:player_id].present? && !current_user.player?
        injuries = injuries.where(status: params[:status]) if params[:status].present?

        render_collection(injuries, each_serializer: InjuryRecordSerializer)
      end

      def show
        return unless authorize_player_access!(@injury_record.player, privileged_roles: %i[admin coach medical_staff])

        render_resource(@injury_record, serializer: InjuryRecordSerializer)
      end

      def create
        injury = InjuryRecord.create!(injury_record_params.merge(recorded_by: current_user))
        render json: { data: serialize_resource(injury, serializer: InjuryRecordSerializer) }, status: :created
      end

      def update
        @injury_record.update!(injury_record_params)
        render_resource(@injury_record, serializer: InjuryRecordSerializer)
      end

      def destroy
        @injury_record.destroy!
        render_success("Injury record deleted successfully.")
      end

      def mark_recovered
        @injury_record.update!(status: :recovered, actual_recovery_date: params[:actual_recovery_date].presence || Date.current)
        render_resource(@injury_record, serializer: InjuryRecordSerializer)
      end

      private

      def set_injury_record
        @injury_record = InjuryRecord.find(params[:id])
      end

      def injury_record_params
        params.fetch(:injury_record, params).permit(
          :player_id, :injury_date, :injury_type, :affected_area, :severity,
          :expected_recovery_date, :actual_recovery_date, :treatment_plan, :status
        )
      end
    end
  end
end
