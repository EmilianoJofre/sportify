module Api
  module V1
    class DashboardController < BaseController
      def overview
        matches = scoped_matches
        finished_matches = matches.finished

        render json: {
          data: {
            active_players: scoped_players.count,
            active_teams: scoped_teams.count,
            upcoming_matches: matches.scheduled.count,
            active_injuries: scoped_injuries.where.not(status: InjuryRecord.statuses[:recovered]).count,
            win_rate: percentage(win_count(finished_matches), finished_matches.count),
            goals_for: goals_for(finished_matches),
            goals_against: goals_against(finished_matches),
            recent_form: finished_matches.recent_first.limit(10).map(&:result)
          },
          included: {
            recent_matches: serialize_resource(matches.recent_first.limit(5), each_serializer: MatchSerializer)
          }
        }
      end

      def team_stats
        team = selected_team
        matches = team ? team.matches.finished : scoped_matches.finished

        render json: {
          data: {
            team: team ? serialize_resource(team, serializer: TeamSerializer) : nil,
            wins: win_count(matches),
            draws: draw_count(matches),
            losses: loss_count(matches),
            goals_for: goals_for(matches),
            goals_against: goals_against(matches),
            average_rating: average_rating(matches),
            last_10_results: matches.recent_first.limit(10).map(&:result)
          }
        }
      end

      def recent_matches
        matches = scoped_matches.recent_first
        matches = matches.where(status: params[:status]) if params[:status].present?

        render_collection(matches, each_serializer: MatchSerializer)
      end

      private

      def scoped_teams
        return Team.where(id: current_player.active_team.id) if current_user.player? && current_player&.active_team

        Team.active
      end

      def scoped_players
        return Player.where(id: current_player.id) if current_user.player? && current_player

        Player.all
      end

      def scoped_matches
        Match.where(team_id: scoped_teams.select(:id))
      end

      def scoped_injuries
        InjuryRecord.where(player_id: scoped_players.select(:id))
      end

      def selected_team
        return current_player&.active_team if current_user.player?
        return unless params[:team_id].present?

        scoped_teams.find_by(id: params[:team_id])
      end

      def goals_for(matches)
        matches.to_a.sum(&:team_score)
      end

      def goals_against(matches)
        matches.to_a.sum(&:opponent_score)
      end

      def win_count(matches)
        matches.to_a.count { |match| match.result == "win" }
      end

      def draw_count(matches)
        matches.to_a.count { |match| match.result == "draw" }
      end

      def loss_count(matches)
        matches.to_a.count { |match| match.result == "loss" }
      end

      def average_rating(matches)
        MatchPerformance.where(match_id: matches.select(:id)).average(:rating).to_f.round(2)
      end

      def percentage(part, total)
        return 0 if total.to_i.zero?

        ((part.to_f / total) * 100).round(1)
      end
    end
  end
end
