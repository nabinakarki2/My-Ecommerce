const ProductModel = require("../model/productdetail.model");
exports.postproduct = async (req, res) => {
  const { title, description, category, price, rating, imageurl } = req.body;
  const product = await ProductModel.create(
    title,
    description,
    category,
    price,
    rating,
    imageurl,
  );
  res.json(product);
};
// exports.getproduct = async (req, res) => {
//   const product = await ProductModel.findAll();
//   res.json(product);
// };

exports.getsingleproduct = async (req, res) => {
  const id = req.params.id;
  const product = await ProductModel.findOne(id);
  res.json(product);
};
exports.deleteproduct = async (req, res) => {
  const id = req.params.id;
  const product = await ProductModel.delete(id);
  res.json(product);
};
exports.updateproduct = async (req, res) => {
  const id = req.params.id;
  const { title, description, category, price, rating, imageurl } = req.body;
  const product = await ProductModel.update(
    id,
    title,
    description,
    category,
    price,
    rating,
    imageurl,
  );
  res.json(product);
};
