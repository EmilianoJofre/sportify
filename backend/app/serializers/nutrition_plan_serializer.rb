class NutritionPlanSerializer < ApplicationSerializer
  attributes :id, :start_date, :end_date, :daily_calories, :daily_protein_g, :daily_carbs_g,
             :daily_fats_g, :meal_plan, :restrictions, :notes, :active

  belongs_to :player, serializer: PlayerSummarySerializer
  belongs_to :created_by, serializer: UserSummarySerializer
end
