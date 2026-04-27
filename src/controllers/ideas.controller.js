const supabase = require("../config/supabase");
const categorizeIdea = require("../utils/categorizeIdea");

function buildValidationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function buildSupabaseError(message, supabaseError) {
  const error = new Error(message);
  error.statusCode = 502;
  error.cause = supabaseError;
  error.meta = {
    code: supabaseError?.code,
    details: supabaseError?.details,
    hint: supabaseError?.hint,
  };
  return error;
}

function normalizeText(value) {
  return typeof value === "string" ? value.trim() : "";
}

async function createIdea(req, res, next) {
  try {
    const title = normalizeText(req.body?.title);
    const description = normalizeText(req.body?.description);

    if (!title) {
      throw buildValidationError("Title is required.");
    }
    if (!description) {
      throw buildValidationError("Description is required.");
    }
    if (title.length > 120) {
      throw buildValidationError("Title must be 120 characters or fewer.");
    }
    if (description.length > 1000) {
      throw buildValidationError("Description must be 1000 characters or fewer.");
    }

    const category = categorizeIdea(title, description);

    const { data, error } = await supabase
      .from("ideas")
      .insert([{ title, description, category }])
      .select("*")
      .single();

    if (error) {
      throw buildSupabaseError(`Failed to create idea: ${error.message}`, error);
    }

    res.status(201).json({
      success: true,
      data,
    });
  } catch (err) {
    next(err);
  }
}

async function getIdeas(_req, res, next) {
  try {
    const { data, error } = await supabase
      .from("ideas")
      .select("*")
      .order("votes", { ascending: false })
      .order("created_at", { ascending: false });

    if (error) {
      throw buildSupabaseError(`Failed to fetch ideas: ${error.message}`, error);
    }

    res.status(200).json({
      success: true,
      data: data || [],
    });
  } catch (err) {
    next(err);
  }
}

async function upvoteIdea(req, res, next) {
  try {
    const { id } = req.params;

    const { data: updatedIdea, error } = await supabase
      .rpc("increment_idea_votes", { idea_id: id })
      .maybeSingle();

    if (error) {
      if (error.code === "22P02") {
        throw buildValidationError("Invalid idea id format.");
      }
      throw buildSupabaseError(`Failed to upvote idea: ${error.message}`, error);
    }

    if (!updatedIdea) {
      const notFoundError = new Error("Idea not found.");
      notFoundError.statusCode = 404;
      throw notFoundError;
    }

    res.status(200).json({
      success: true,
      data: updatedIdea,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createIdea,
  getIdeas,
  upvoteIdea,
};
