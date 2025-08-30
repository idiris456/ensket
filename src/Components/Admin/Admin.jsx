import { useState } from "react";
import "./Admin.scss";
import { FiUpload } from "react-icons/fi";
import { useDispatch } from "react-redux";
import { addProducts } from "../../Redux/productsSlice";

const Admin = () => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [available, setAvailable] = useState("");
  const [image, setImage] = useState(null);
  const [finish, setFinish] = useState(false);
  const dispatch = useDispatch();

  const handleChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const addProduct = () => {
    const newProduct = {
      id: Date.now(),
      quantity: 1,
      name,
      price,
      description,
      brand,
      available,
      image,
    };
    dispatch(addProducts(newProduct));
    setName("");
    setPrice("");
    setDescription("");
    setBrand("");
    setAvailable("");
    setImage(null);
    setFinish(false);
  };

  const previewData = () => {
    if (
      name.trim() === "" ||
      price.trim() === "" ||
      description.trim() === "" ||
      brand.trim() === "" ||
      available.trim() === "" ||
      !image
    ) {
      alert("Заполни все поля, включая фото");
      return;
    }
    setFinish(true);
  };

  return (
    <section id="admin">
      <div className="container">
        <div className="admin">
          <div className="admin--top">
            <h2>PRODUCT INFORMATION</h2>
            <div className="admin--top__content">
              <div className="admin--top__content--forms">
                {/* Inputs */}
                <Input label="PRODUCT NAME:" value={name} onChange={setName} />
                <Input
                  label="PRODUCT PRICE:"
                  type="number"
                  value={price}
                  onChange={setPrice}
                />
                <Input
                  label="PRODUCT DESCRIPTION:"
                  value={description}
                  onChange={setDescription}
                />
                <Input
                  label="PRODUCT BRAND:"
                  value={brand}
                  onChange={setBrand}
                />
                <Input
                  label="NO.OF BATCHES AVAILABLE:"
                  value={available}
                  onChange={setAvailable}
                />
              </div>

              <div className="admin--top__content--files">
                <label htmlFor="file-upload" className="upload-label">
                  UPLOAD PRODUCT IMAGE:
                </label>
                <label htmlFor="file-upload" className="upload-icon">
                  <FiUpload />
                </label>
                <input
                  type="file"
                  id="file-upload"
                  accept="image/*"
                  onChange={handleChange}
                  style={{ display: "none" }}
                />
                <button onClick={previewData}>PREVIEW PRODUCT</button>
              </div>
            </div>
          </div>

          {finish && (
            <div className="admin--bottom">
              <h2>PRODUCT PREVIEW</h2>
              <div className="admin--bottom__content">
                <div className="admin--bottom__content--forms">
                  <Input label="PRODUCT NAME:" value={name} readOnly />
                  <Input label="PRODUCT PRICE:" value={price} readOnly />
                  <Input
                    label="PRODUCT DESCRIPTION:"
                    value={description}
                    readOnly
                  />
                  <Input label="PRODUCT BRAND:" value={brand} readOnly />
                  <Input
                    label="NO.OF BATCHES AVAILABLE:"
                    value={available}
                    readOnly
                  />
                </div>

                <div className="admin--bottom__content--files">
                  <label className="upload-label">UPLOADED IMAGE:</label>
                  {image && (
                    <img
                      src={image}
                      alt="preview"
                      width={100}
                      height={100}
                      style={{ display: "block", marginBottom: "10px" }}
                    />
                  )}
                  <button onClick={addProduct}>POST PRODUCT</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

const Input = ({
  label,
  value,
  onChange = () => {},
  type = "text",
  readOnly = false,
}) => (
  <div className="admin--top__content--forms__label">
    <label>{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      readOnly={readOnly}
    />
  </div>
);

export default Admin;
