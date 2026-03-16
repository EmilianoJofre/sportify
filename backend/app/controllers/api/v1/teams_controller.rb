module Api
  module V1
    class TeamsController < BaseController
      before_action :set_team, only: %i[show update destroy roster schedule statistics]
      before_action :ensure_coach_access!, only: %i[create update]
      before_action :ensure_admin!, only: :destroy

      def index
        teams = current_user.player? && current_player&.active_team ? Team.where(id: current_player.active_team.id) : Team.ordered
        teams = teams.where(season: params[:season]) if params[:season].present?
        teams = teams.where(active: boolean_param(:active)) if params.key?(:active)

        render_collection(teams, each_serializer: TeamSerializer)
      end

      def show
        render_resource(@team, serializer: TeamSerializer)
      end

      def create
        team = Team.create!(team_params)
        render json: { data: serialize_resource(team, serializer: TeamSerializer) }, status: :created
      end

      def update
        @team.update!(team_params)
        render_resource(@team, serializer: TeamSerializer)
      end

      def destroy
        @team.destroy!
        render_success("Team deleted successfully.")
      end

      def roster
        assignments = @team.team_players.active.includes(player: :user).order("joined_at DESC")
        render_collection(assignments, each_serializer: TeamPlayerSerializer)
      end

      def schedule
        render json: {
          data: {
            upcoming_matches: serialize_resource(@team.matches.upcoming_first.limit(10), each_serializer: MatchSerializer),
            training_sessions: serialize_resource(@team.training_sessions.recent_first.limit(10), each_serializer: TrainingSessionSerializer)
          }
        }
      end

      def statistics
        matches = @team.matches.finished

        render json: {
          data: {
            team: serialize_resource(@team, serializer: TeamSerializer),
            roster_size: @team.team_players.active.count,
            wins: matches.to_a.count { |match| match.result == "win" },
            draws: matches.to_a.count { |match| match.result == "draw" },
            losses: matches.to_a.count { |match| match.result == "loss" },
            goals_for: matches.to_a.sum(&:team_score),
            goals_against: matches.to_a.sum(&:opponent_score)
          }
        }
      end

      private

      def set_team
        @team = Team.find(params[:id])
      end

      def team_params
        params.fetch(:team, params).permit(:name, :category, :season, :coach_id, :active)
      end
    end
  end
end
