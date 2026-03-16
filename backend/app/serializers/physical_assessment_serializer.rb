class PhysicalAssessmentSerializer < ApplicationSerializer
  attributes :id, :assessment_date, :weight, :body_fat_percentage, :muscle_mass_percentage,
             :vo2_max, :speed_test, :vertical_jump, :flexibility_score, :notes

  belongs_to :player, serializer: PlayerSummarySerializer
  belongs_to :assessed_by, serializer: UserSummarySerializer
end
