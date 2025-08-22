"use client";
import React,{useActionState} from "react";
type  productFormState = {
  errors?:Record<string,string[]>
  message?:string
}
const initialState:productFormState = {};
async function submitProduct(prevState:productFormState,formData:FormData)
{
    const json:Record<string,any> = {};
    formData.forEach((value,key)=>{json[key]=value})
    console.log(json);
    const res = await fetch('http://localhost:3000/api/products',{
      method:"POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(json),
    })
    return res.json();

}
const Page = () => {
  const [state, formAction, isPending] = useActionState(
    submitProduct,
    initialState
  );
  return (
    <div
      className="d-flex align-items-center justify-content-center flex-column mb-3 imgg"
      style={{
        height: "100vh",
        width: "100%",
      
        
      }}
    >
      <form action={formAction} style={{ width: "60%",backgroundColor: "rgba(255, 255, 255, 0.5)",backdropFilter: "blur(5px)", // blur background behind form
          WebkitBackdropFilter: "blur(5px)",boxShadow: "0 4px 30px rgba(0, 0, 0, 0.1)",}} className="p-5">
        <div className="mb-3">
          <label htmlFor="title" className="form-label fs-4">
            title
          </label>
          <input
            type="text"
            className="form-control"
            id="title"
            aria-describedby="title"
            placeholder="title" name="title"
          />
          {state.errors?.title && (
            <div className="text-danger">{state.errors.title.join(", ")}</div>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="description" className="form-label fs-4">
            description
          </label>
          <input
            type="text"
            className="form-control"
            id="description"
            placeholder="description" name="description"
          />
          {state.errors?.description && (
            <div className="text-danger">
              {state.errors.description.join(", ")}
            </div>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="category" className="form-label fs-4">
            category
          </label>
          <input
            type="text"
            className="form-control"
            id="category"
            placeholder="category" name="category"
          />
          {state.errors?.category && (
            <div className="text-danger">{state.errors.category.join(", ")}</div>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="price" className="form-label fs-4">
            price
          </label>
          <input
            type="number"
            className="form-control"
            id="price"
            placeholder="price" name="price"
          />
          {state.errors?.price && (
            <div className="text-danger">{state.errors.price.join(", ")}</div>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="imagesrc" className="form-label fs-4">
            image
          </label>

          <input
            type="text"
            className="form-control "
            id="imagesrc"
            placeholder="image src" name="imagesrc"
          />
          {state.errors?.imagesrc && (
            <div className="text-danger">{state.errors.imagesrc.join(", ")}</div>
          )}
        </div>

       <button type="submit" className="btn btn-primary" disabled={isPending}>
          {isPending ? "Submitting..." : "Submit"}
        </button>
      </form>
      {state.message && (
          <div className="alert alert-success mt-3">{state.message}</div>
        )}
    </div>
  );
};

export default Page;
