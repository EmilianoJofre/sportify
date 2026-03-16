require "rails_helper"

RSpec.describe User, type: :model do
  it "is valid with the factory defaults" do
    expect(build(:user)).to be_valid
  end

  it "normalizes the email before validation" do
    user = build(:user, email: "UPPERCASE@METRIC.LOCAL")

    user.validate

    expect(user.email).to eq("uppercase@metric.local")
  end

  it "requires a unique email" do
    create(:user, email: "duplicate@metric.local")
    duplicate = build(:user, email: "duplicate@metric.local")

    expect(duplicate).not_to be_valid
  end
end
