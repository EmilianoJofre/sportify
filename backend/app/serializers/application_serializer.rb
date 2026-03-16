class ApplicationSerializer < ActiveModel::Serializer
  include Rails.application.routes.url_helpers

  private

  def attachment_url(attachment)
    return unless attachment.attached?

    rails_blob_url(attachment)
  end
end
