module Api
  module V1
    class ReportsController < BaseController
      def player_report
        player = Player.find(params[:id])
        return unless authorize_player_access!(player)

        render json: {
          data: {
            player: serialize_resource(player, serializer: PlayerSerializer),
            statistics: player_statistics(player),
            recent_matches: serialize_resource(player.matches.recent_first.limit(10), each_serializer: MatchSerializer),
            assessments: serialize_resource(player.physical_assessments.recent_first.limit(12), each_serializer: PhysicalAssessmentSerializer),
            nutrition_plans: serialize_resource(player.nutrition_plans.recent_first.limit(6), each_serializer: NutritionPlanSerializer),
            injuries: serialize_resource(player.injury_records.recent_first.limit(10), each_serializer: InjuryRecordSerializer)
          }
        }
      end

      def team_report
        team = Team.find(params[:id])
        matches = team.matches.finished

        render json: {
          data: {
            team: serialize_resource(team, serializer: TeamSerializer),
            roster: serialize_resource(team.team_players.active, each_serializer: TeamPlayerSerializer),
            matches: serialize_resource(team.matches.recent_first.limit(15), each_serializer: MatchSerializer),
            summary: {
              wins: matches.to_a.count { |match| match.result == "win" },
              draws: matches.to_a.count { |match| match.result == "draw" },
              losses: matches.to_a.count { |match| match.result == "loss" },
              goals_for: matches.to_a.sum(&:team_score),
              goals_against: matches.to_a.sum(&:opponent_score)
            }
          }
        }
      end

      def season_report
        teams = Team.where(season: params[:season]).includes(:matches, :team_players)

        render json: {
          data: {
            season: params[:season],
            teams: teams.map do |team|
              matches = team.matches.finished
              {
                team: serialize_resource(team, serializer: TeamSummarySerializer),
                roster_size: team.team_players.active.count,
                matches_played: matches.count,
                wins: matches.to_a.count { |match| match.result == "win" },
                draws: matches.to_a.count { |match| match.result == "draw" },
                losses: matches.to_a.count { |match| match.result == "loss" },
                goals_for: matches.to_a.sum(&:team_score),
                goals_against: matches.to_a.sum(&:opponent_score)
              }
            end
          }
        }
      end

      private

      def player_statistics(player)
        performances = player.match_performances
        {
          appearances: performances.count,
          minutes_played: performances.sum(:minutes_played),
          goals: performances.sum(:goals),
          assists: performances.sum(:assists),
          yellow_cards: performances.sum(:yellow_cards),
          red_cards: performances.sum(:red_cards),
          average_rating: performances.average(:rating).to_f.round(2)
        }
      end
    end
  end
end
