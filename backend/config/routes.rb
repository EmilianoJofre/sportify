Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    namespace :v1 do
      post "auth/login", to: "authentication#login"
      post "auth/register", to: "authentication#register"
      post "auth/refresh", to: "authentication#refresh"
      get "auth/me", to: "authentication#me"

      get "dashboard/overview", to: "dashboard#overview"
      get "dashboard/team_stats", to: "dashboard#team_stats"
      get "dashboard/recent_matches", to: "dashboard#recent_matches"

      resources :users do
        member do
          patch :toggle_active
        end
      end

      resources :players do
        member do
          get :profile
          get :statistics
          get :physical_history
          get :nutrition_plans
          get :injury_history
        end
      end

      resources :teams do
        member do
          get :roster
          get :schedule
          get :statistics
        end

        resources :team_players, only: %i[create destroy]
      end

      resources :matches do
        resources :match_performances, only: %i[index create update]
      end

      resources :physical_assessments

      resources :nutrition_plans do
        member do
          patch :activate
          patch :deactivate
        end
      end

      resources :training_sessions do
        resources :training_attendances, only: %i[index create update]
      end

      resources :injury_records do
        member do
          patch :mark_recovered
        end
      end

      get "reports/player/:id", to: "reports#player_report"
      get "reports/team/:id", to: "reports#team_report"
      get "reports/season/:season", to: "reports#season_report"
    end
  end
end
