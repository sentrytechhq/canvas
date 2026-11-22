-- Indexed prefix retrieval gives the correction guard enough catalog words
-- to consider two-edit mistakes such as cemt and caemnt.
create index product_search_terms_prefix
  on canvas_private.product_search_terms(term text_pattern_ops);
analyze canvas_private.product_search_terms;
