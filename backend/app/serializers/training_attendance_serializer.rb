class TrainingAttendanceSerializer < ApplicationSerializer
  attributes :id, :attended, :performance_rating, :notes

  belongs_to :training_session, serializer: TrainingSessionSerializer
  belongs_to :player, serializer: PlayerSummarySerializer
end
