class PlayerSerializer < ApplicationSerializer
  attributes :id, :user_id, :full_name, :email, :phone, :jersey_number, :position, :date_of_birth,
             :age, :height, :weight, :blood_type, :emergency_contact_name, :emergency_contact_phone,
             :contract_start_date, :contract_end_date, :photo_url, :documents, :created_at, :updated_at

  belongs_to :user, serializer: UserSummarySerializer
  belongs_to :active_team, serializer: TeamSummarySerializer

  def photo_url
    attachment_url(object.photo) || object.photo_url
  end

  def documents
    object.documents.map do |document|
      {
        id: document.id,
        filename: document.filename.to_s,
        url: attachment_url(document)
      }
    end
  end
end
