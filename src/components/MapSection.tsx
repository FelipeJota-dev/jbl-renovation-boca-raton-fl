export default function MapSection() {
  return (
    <section className="h-[450px] w-full relative">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d113941.2829285172!2d-80.198305!3d26.372579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88d8e20259eb5da7%3A0xe54dbeba462e7dbb!2sBoca%20Raton%2C%20FL!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
        width="100%" 
        height="100%" 
        style={{ border: 0 }} 
        allowFullScreen={false} 
        loading="lazy" 
        referrerPolicy="no-referrer-when-downgrade"
        title="JBL Renovation Service Area Map"
        className="block"
      ></iframe>
      <div className="absolute inset-0 pointer-events-none border-y border-white/10" />
    </section>
  );
}
