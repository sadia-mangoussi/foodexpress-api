import Joi from 'joi';
import mongoose from 'mongoose';

const objectId = () => Joi.string().custom((v, helpers)=>{
  if (!mongoose.Types.ObjectId.isValid(v)) return helpers.error('any.invalid');
  return v;
}, 'ObjectId validation');

export const registerSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    username: Joi.string().min(2).max(40).required(),
    password: Joi.string().min(6).max(100).required(),
    role: Joi.string().valid('user','admin').default('user')
  })
});

export const loginSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  })
});

export const userUpdateSchema = Joi.object({
  params: Joi.object({ id: objectId().required() }),
  body: Joi.object({
    email: Joi.string().email(),
    username: Joi.string().min(2).max(40),
    password: Joi.string().min(6).max(100),
    role: Joi.forbidden()
  }).min(1)
});

export const idParamSchema = Joi.object({
  params: Joi.object({ id: objectId().required() })
});

export const paginationSortSchema = Joi.object({
  query: Joi.object({
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(100).default(10),
    sort: Joi.string().default('createdAt'),
    order: Joi.string().valid('asc','desc').default('asc'),
    restaurant_id: Joi.string().optional()
  })
});

export const restaurantCreateSchema = Joi.object({
  body: Joi.object({
    name: Joi.string().required(),
    address: Joi.string().required(),
    phone: Joi.string().required(),
    opening_hours: Joi.string().required()
  })
});

export const restaurantUpdateSchema = Joi.object({
  params: Joi.object({ id: objectId().required() }),
  body: Joi.object({
    name: Joi.string(),
    address: Joi.string(),
    phone: Joi.string(),
    opening_hours: Joi.string()
  }).min(1)
});

export const menuCreateSchema = Joi.object({
  body: Joi.object({
    restaurant_id: objectId().required(),
    name: Joi.string().required(),
    description: Joi.string().allow(''),
    price: Joi.number().min(0).required(),
    category: Joi.string().allow('')
  })
});

export const menuUpdateSchema = Joi.object({
  params: Joi.object({ id: objectId().required() }),
  body: Joi.object({
    restaurant_id: objectId(),
    name: Joi.string(),
    description: Joi.string().allow(''),
    price: Joi.number().min(0),
    category: Joi.string().allow('')
  }).min(1)
});
