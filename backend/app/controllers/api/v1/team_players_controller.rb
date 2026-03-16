module Api
  module V1
    class TeamPlayersController < BaseController
      before_action :ensure_coach_access!
      before_action :set_team
      before_action :set_team_player, only: :destroy

      def create
        team_player = @team.team_players.create!(team_player_params)
        render json: { data: serialize_resource(team_player, serializer: TeamPlayerSerializer) }, status: :created
      end

      def destroy
        @team_player.update!(left_at: params[:left_at].presence || Date.current, is_active: false)
        render json: { data: serialize_resource(@team_player, serializer: TeamPlayerSerializer) }
      end

      private

      def set_team
        @team = Team.find(params[:team_id])
      end

      def set_team_player
        @team_player = @team.team_players.find(params[:id])
      end

      def team_player_params
        params.fetch(:team_player, params).permit(:player_id, :joined_at, :left_at, :is_active)
      end
    end
  end
end
