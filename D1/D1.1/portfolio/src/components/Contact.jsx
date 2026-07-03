function Contact() {
  return (
    <section>
      <h2>Contact</h2>

      <form>
        <input type="text" placeholder="Name" />
        <br /><br />

        <input type="email" placeholder="Email" />
        <br /><br />

        <textarea placeholder="Message"></textarea>
        <br /><br />

        <button>Send</button>
      </form>
    </section>
  );
}

export default Contact;