class ApplicationController < ActionController::API
  include ActionController::MimeResponds
  include Paginatable

  rescue_from ActiveRecord::RecordNotFound, with: :render_not_found
  rescue_from ActiveRecord::RecordInvalid, with: :render_unprocessable_entity
  rescue_from ActionController::ParameterMissing, with: :render_bad_request
  rescue_from JsonWebToken::Error, with: :render_unauthorized

  private

  def authenticate_user!
    payload = JsonWebToken.decode(extracted_token)
    @current_user = User.active.find(payload[:user_id])
    @current_payload = payload
    Current.user = @current_user
  rescue ActiveRecord::RecordNotFound
    render_unauthorized("Your session is no longer valid.")
  end

  def current_user
    @current_user
  end

  def current_payload
    @current_payload || {}
  end

  def current_player
    current_user&.player_profile
  end

  def require_roles!(*roles)
    return true if current_user && roles.map(&:to_s).include?(current_user.role)

    render_forbidden("You do not have permission to perform this action.")
    false
  end

  def require_admin_or_same_user!(user)
    return true if current_user&.admin? || current_user == user

    render_forbidden("You do not have access to this resource.")
    false
  end

  def require_admin_or_same_player!(player)
    return true if current_user&.admin?
    return true if current_user&.player? && current_player == player

    render_forbidden("You do not have access to this player record.")
    false
  end

  def render_collection(scope, each_serializer:)
    payload = paginate(scope)

    render json: {
      data: serialize_resource(payload[:records], each_serializer: each_serializer),
      meta: payload[:meta]
    }
  end

  def render_resource(resource, serializer:)
    render json: { data: serialize_resource(resource, serializer: serializer) }
  end

  def serialize_resource(resource, serializer: nil, each_serializer: nil)
    options = {}
    options[:serializer] = serializer if serializer
    options[:each_serializer] = each_serializer if each_serializer

    ActiveModelSerializers::SerializableResource.new(resource, **options).as_json
  end

  def render_success(message, status: :ok, meta: {})
    render json: { message: message, meta: meta }, status: status
  end

  def render_not_found(exception)
    render json: { error: exception.message }, status: :not_found
  end

  def render_unprocessable_entity(exception)
    record = exception.respond_to?(:record) ? exception.record : nil

    render json: {
      error: "Validation failed",
      details: record&.errors&.full_messages || [exception.message]
    }, status: :unprocessable_entity
  end

  def render_bad_request(exception)
    render json: { error: exception.message }, status: :bad_request
  end

  def render_unauthorized(exception_or_message)
    message = exception_or_message.respond_to?(:message) ? exception_or_message.message : exception_or_message
    render json: { error: message.presence || "Unauthorized" }, status: :unauthorized
  end

  def render_forbidden(message)
    render json: { error: message }, status: :forbidden
  end

  def extracted_token
    header = request.headers["Authorization"].to_s
    token = header.start_with?("Bearer ") ? header.split.last : params[:token] || params[:refresh_token]
    raise JsonWebToken::Error, "Missing authentication token." if token.blank?

    token
  end
end
