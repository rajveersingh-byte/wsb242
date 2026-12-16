import React, { useState } from 'react'

export default function App() {

  const [FormData, Setformdata] = useState(JSON.parse(localStorage.getItem('formdata')) || []);

  console.log(FormData);

  let formhandling = (e) => {
    e.preventDefault();

    let name = e.target.name.value;
    let email = e.target.email.value;
    let phone = e.target.phone.value;
    let message = e.target.message.value;

    if (!name || !email || !phone) {
      return alert("Please Feel this require fields")
    }

    let Obj = {
      UserName: name,
      UserEmail: email,
      UserPhone: phone,
      Message: message
    }

    let newArray = JSON.parse(localStorage.getItem("formdata")) || [];

    newArray.push(Obj);

    localStorage.setItem('formdata', JSON.stringify(newArray));

    Setformdata(newArray);

  }

  return (
    <div className='max-w-[1100px] border border-1 border-red-200 mx-auto py-5'>

      <h1 className='text-center text-3xl font-bold'>Contact Form</h1>
      <form className="max-w-md mx-auto" onSubmit={formhandling}>

        <div className="relative z-0 w-full mb-5 group">
          <input
            type="text"
            name="name"
            id="floating_text"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required=""
          />
          <label
            htmlFor="floating_text"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Name
          </label>
        </div>
        <div className="relative z-0 w-full mb-5 group">
          <input
            type="email"
            name="email"
            id="floating_email"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required=""
          />
          <label
            htmlFor="floating_email"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Email
          </label>
        </div>


        <div className="relative z-0 w-full mb-5 group">
          <input
            type="tel"
            name="phone"
            id="floating_phone"
            className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
            placeholder=" "
            required=""
            maxLength={10}
          />
          <label
            htmlFor="floating_phone"
            className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto"
          >
            Phone number
          </label>
        </div>



        <div className='relative z-0 w-full mb-5 group'>

          <label
            htmlFor="message"
            className="block mb-2.5 text-sm font-medium text-heading"
          >
            Your message
          </label>
          <textarea
            id="message"
            name='message'
            rows={4}
            className="bg-neutral-secondary-medium border border-default-medium text-heading text-sm rounded-base focus:ring-brand focus:border-brand block w-full p-3.5 shadow-xs placeholder:text-body"
            placeholder="Write your thoughts here..."
            defaultValue={""}
          />

        </div>
        <button
          type="submit"
          className="text-white bg-blue-600 rounded-3xl box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none"
        >
          Submit
        </button>
      </form>

    </div>
  )
}
