const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema(
  {
    title:     { type: String },
    price:     { type: String },   
    location:  { type: String },
    image:     { type: String },
    bedrooms:  { type: Number },
    bathrooms: { type: Number },
    area:      { type: String },   
    tag: {
      type: String,
      enum: ['Premium', 'New', 'Hot', 'Exclusive'],
      default: 'New',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Property', propertySchema);