module Paginatable
  extend ActiveSupport::Concern

  DEFAULT_PER_PAGE = 20
  MAX_PER_PAGE = 100

  private

  def paginate(scope)
    page = [params.fetch(:page, 1).to_i, 1].max
    per_page = [params.fetch(:per_page, DEFAULT_PER_PAGE).to_i, 1].max
    per_page = [per_page, MAX_PER_PAGE].min

    {
      records: scope.limit(per_page).offset((page - 1) * per_page),
      meta: {
        page: page,
        per_page: per_page,
        total_count: scope.except(:limit, :offset).count
      }
    }
  end
end
