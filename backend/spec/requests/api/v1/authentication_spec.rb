require "rails_helper"

RSpec.describe "Api::V1::Authentication", type: :request do
  let!(:user) { create(:user, email: "player@metric.local", password: "Password123!", password_confirmation: "Password123!") }

  describe "POST /api/v1/auth/login" do
    it "authenticates a valid user" do
      post "/api/v1/auth/login", params: { email: user.email, password: "Password123!" }

      expect(response).to have_http_status(:ok)
      expect(JSON.parse(response.body).dig("meta", "access_token")).to be_present
    end

    it "rejects invalid credentials" do
      post "/api/v1/auth/login", params: { email: user.email, password: "wrong-password" }

      expect(response).to have_http_status(:unauthorized)
    end
  end

  describe "POST /api/v1/auth/register" do
    it "creates a new player account" do
      expect do
        post "/api/v1/auth/register", params: {
          email: "new-player@metric.local",
          password: "Password123!",
          password_confirmation: "Password123!",
          first_name: "New",
          last_name: "Player"
        }
      end.to change(User, :count).by(1).and change(Player, :count).by(1)

      expect(response).to have_http_status(:created)
    end
  end
end
