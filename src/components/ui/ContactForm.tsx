function ContactForm(){
    return(
        <form className="card max-w-xl mx-auto p-10 fade-in">

            <input
            type="text"
            placeholder=" Your Name"
            
            />
            <br/><br/>

            <input
            type="email"
            placeholder="Your Email"
            />


            <br/><br/>

            <textarea
            rows={60}
            placeholder="Message"
            
            />
            <button
                className="bg-blue-600 hover :bg-blue-700 text-white px-8 py-3 rounded-full">

                    Send Message
            </button>
        </form>
    )
}
export default ContactForm;
