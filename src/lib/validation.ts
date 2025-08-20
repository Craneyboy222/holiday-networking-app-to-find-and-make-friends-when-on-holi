import Joi from 'joi';

export const validateUser = (user) => {
  const schema = Joi.object({
    username: Joi.string().min(3).max(255).required(),
    email: Joi.string().email().required(),
    password_hash: Joi.string().required(),
    profile_picture: Joi.string().optional(),
    bio: Joi.string().optional(),
    language_preference: Joi.string().length(2).required()
  });
  return schema.validateAsync(user);
};

// Additional validation schemas for Messages, Events, Reviews, etc.