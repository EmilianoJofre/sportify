class TeamSerializer < TeamSummarySerializer
  attributes :roster_size, :upcoming_matches_count

  belongs_to :coach, serializer: UserSummarySerializer

  def roster_size
    object.team_players.active.count
  end

  def upcoming_matches_count
    object.matches.scheduled.count
  end
end
