module Api
  module V1
    class MatchPerformancesController < BaseController
      before_action :set_match
      before_action :set_match_performance, only: :update
      before_action :ensure_coach_access!, only: %i[create update]

      def index
        render_collection(@match.match_performances.includes(player: :user), each_serializer: MatchPerformanceSerializer)
      end

      def create
        performance = @match.match_performances.create!(match_performance_params)
        render json: { data: serialize_resource(performance, serializer: MatchPerformanceSerializer) }, status: :created
      end

      def update
        @match_performance.update!(match_performance_params)
        render_resource(@match_performance, serializer: MatchPerformanceSerializer)
      end

      private

      def set_match
        @match = Match.find(params[:match_id])
      end

      def set_match_performance
        @match_performance = @match.match_performances.find(params[:id])
      end

      def match_performance_params
        params.fetch(:match_performance, params).permit(
          :player_id, :minutes_played, :goals, :assists, :yellow_cards, :red_cards, :rating, :notes
        )
      end
    end
  end
end
