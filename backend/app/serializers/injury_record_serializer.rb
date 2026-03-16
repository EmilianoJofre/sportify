class InjuryRecordSerializer < ApplicationSerializer
  attributes :id, :injury_date, :injury_type, :affected_area, :severity, :expected_recovery_date,
             :actual_recovery_date, :treatment_plan, :status

  belongs_to :player, serializer: PlayerSummarySerializer
  belongs_to :recorded_by, serializer: UserSummarySerializer
end
