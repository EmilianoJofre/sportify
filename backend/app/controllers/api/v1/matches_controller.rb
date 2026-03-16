module Api
  module V1
    class MatchesController < BaseController
      before_action :set_match, only: %i[show update destroy]
      before_action :ensure_coach_access!, only: %i[create update destroy]

      def index
        matches = Match.includes(:team).recent_first
        matches = matches.where(team_id: params[:team_id]) if params[:team_id].present?
        matches = matches.where(match_type: params[:match_type]) if params[:match_type].present?
        matches = matches.where(status: params[:status]) if params[:status].present?
        matches = matches.where("match_date >= ?", params[:date_from]) if params[:date_from].present?
        matches = matches.where("match_date <= ?", params[:date_to]) if params[:date_to].present?
        matches = matches.joins(:team).where(teams: { season: params[:season] }) if params[:season].present?

        render_collection(matches, each_serializer: MatchSerializer)
      end

      def show
        render_resource(@match, serializer: MatchSerializer)
      end

      def create
        match = Match.create!(match_params)
        render json: { data: serialize_resource(match, serializer: MatchSerializer) }, status: :created
      end

      def update
        @match.update!(match_params)
        render_resource(@match, serializer: MatchSerializer)
      end

      def destroy
        @match.destroy!
        render_success("Match deleted successfully.")
      end

      private

      def set_match
        @match = Match.find(params[:id])
      end

      def match_params
        params.fetch(:match, params).permit(
          :team_id, :opponent_name, :match_date, :location, :match_type,
          :home_score, :away_score, :is_home, :status, :notes
        )
      end
    end
  end
end
