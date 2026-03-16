class UserSerializer < UserSummarySerializer
  attributes :phone, :player_id, :created_at, :updated_at

  def player_id
    object.player_profile&.id
  end
end
