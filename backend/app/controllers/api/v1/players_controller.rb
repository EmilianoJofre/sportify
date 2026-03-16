module Api
  module V1
    class PlayersController < BaseController
      before_action :set_player, only: %i[show update destroy profile statistics physical_history nutrition_plans injury_history]
      before_action :ensure_coach_access!, only: %i[index create update destroy]
      before_action :authorize_player_view!, only: %i[show profile statistics physical_history nutrition_plans injury_history]

      def index
        players = Player.includes(:user, :team_players).ordered
        players = players.where(position: params[:position]) if params[:position].present?
        players = players.joins(:team_players).where(team_players: { team_id: params[:team_id], is_active: true }) if params[:team_id].present?

        render_collection(players.distinct, each_serializer: PlayerSerializer)
      end

      def show
        render_resource(@player, serializer: PlayerSerializer)
      end

      def create
        player = nil

        Player.transaction do
          user = params[:user_id].present? ? User.find(params[:user_id]) : create_player_user!
          player = user.player_profile || user.build_player_profile
          player.assign_attributes(player_params)
          player.save!
        end

        render json: { data: serialize_resource(player, serializer: PlayerSerializer) }, status: :created
      end

      def update
        Player.transaction do
          @player.update!(player_params)
          @player.user.update!(user_params) if user_payload.present?
        end

        render_resource(@player, serializer: PlayerSerializer)
      end

      def destroy
        @player.destroy!
        render_success("Player profile deleted successfully.")
      end

      def profile
        render json: {
          data: {
            player: serialize_resource(@player, serializer: PlayerSerializer),
            recent_matches: serialize_resource(@player.matches.recent_first.limit(5), each_serializer: MatchSerializer),
            recent_assessments: serialize_resource(@player.physical_assessments.recent_first.limit(5), each_serializer: PhysicalAssessmentSerializer),
            active_nutrition_plan: @player.active_nutrition_plan ? serialize_resource(@player.active_nutrition_plan, serializer: NutritionPlanSerializer) : nil,
            recent_injuries: serialize_resource(@player.injury_records.recent_first.limit(5), each_serializer: InjuryRecordSerializer)
          }
        }
      end

      def statistics
        performances = @player.match_performances

        render json: {
          data: {
            appearances: performances.count,
            minutes_played: performances.sum(:minutes_played),
            goals: performances.sum(:goals),
            assists: performances.sum(:assists),
            yellow_cards: performances.sum(:yellow_cards),
            red_cards: performances.sum(:red_cards),
            average_rating: performances.average(:rating).to_f.round(2)
          }
        }
      end

      def physical_history
        render_collection(@player.physical_assessments.recent_first, each_serializer: PhysicalAssessmentSerializer)
      end

      def nutrition_plans
        render_collection(@player.nutrition_plans.recent_first, each_serializer: NutritionPlanSerializer)
      end

      def injury_history
        render_collection(@player.injury_records.recent_first, each_serializer: InjuryRecordSerializer)
      end

      private

      def set_player
        @player = Player.find(params[:id])
      end

      def authorize_player_view!
        authorize_player_access!(@player)
      end

      def create_player_user!
        user = User.new(user_params.merge(role: :player, active: true))
        user.save!
        user
      end

      def user_payload
        params.fetch(:user, ActionController::Parameters.new)
      end

      def user_params
        user_payload.permit(:email, :password, :password_confirmation, :first_name, :last_name, :phone)
      end

      def player_params
        params.fetch(:player, params).permit(
          :jersey_number, :position, :date_of_birth, :height, :weight, :blood_type,
          :emergency_contact_name, :emergency_contact_phone, :contract_start_date,
          :contract_end_date, :photo_url
        )
      end
    end
  end
end
