class PlayerSummarySerializer < ApplicationSerializer
  attributes :id, :user_id, :full_name, :jersey_number, :position, :photo_url

  def photo_url
    attachment_url(object.photo) || object.photo_url
  end
end
