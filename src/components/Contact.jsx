import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaCheckCircle, FaSpinner } from 'react-icons/fa';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate API request delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({ name: '', email: '', message: '' });

    // Hide success message after 5 seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-secondary text-xs uppercase tracking-widest font-bold bg-secondary/10 px-3 py-1.5 rounded-full">
              Connect With Us
            </span>
            <h2 className="text-3xl md:text-5xl font-bold font-poppins text-primary mt-4 mb-6">
              Get In Touch
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-secondary to-accent mx-auto mb-6 rounded-full" />
            <p className="text-lg text-text-custom/80 leading-relaxed">
              We would love to hear from you. Have a project in mind, or just want to chat? Send us a message below.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left Column: Contact info cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/80 flex flex-col space-y-8 flex-grow">
              <h3 className="text-2xl font-bold text-primary font-poppins">
                Contact Information
              </h3>
              <p className="text-text-custom/75 leading-relaxed">
                Reach out to us directly through any of our channels or stop by our office. Our expert team is ready to answer your questions.
              </p>

              {/* Detail Items */}
              <div className="flex flex-col space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <FaEnvelope size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-primary uppercase tracking-wider">Email Us</h4>
                    <a href="mailto:info@shedi-concept.com" className="text-text-custom/80 hover:text-secondary font-medium transition-colors">
                      info@shedi-concept.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <FaPhone size={20} className="transform rotate-90" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-primary uppercase tracking-wider">Call Us</h4>
                    <a href="tel:+1234567890" className="text-text-custom/80 hover:text-secondary font-medium transition-colors">
                      +1 (234) 567-890
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <FaMapMarkerAlt size={20} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-primary uppercase tracking-wider">Our Office</h4>
                    <p className="text-text-custom/80 font-medium">
                      123 Innovation Boulevard, Suite 500<br />Silicon Valley, CA 94025
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200/80 h-full">
              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center justify-center text-center py-16 h-full"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    >
                      <FaCheckCircle className="text-green-500 mb-6" size={64} />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-primary font-poppins mb-2">Message Sent!</h3>
                    <p className="text-text-custom/75 max-w-sm">
                      Thank you for contacting Shedi-concept Digitals. We will get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="flex flex-col space-y-6 text-left"
                    noValidate
                  >
                    {/* Name Field */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="name" className="text-sm font-bold text-primary">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-200 focus:border-secondary focus:ring-secondary/20'
                        }`}
                        placeholder="John Doe"
                        required
                      />
                      {errors.name && (
                        <p className="text-red-500 text-xs font-semibold">{errors.name}</p>
                      )}
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="email" className="text-sm font-bold text-primary">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                          errors.email
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-200 focus:border-secondary focus:ring-secondary/20'
                        }`}
                        placeholder="john@example.com"
                        required
                      />
                      {errors.email && (
                        <p className="text-red-500 text-xs font-semibold">{errors.email}</p>
                      )}
                    </div>

                    {/* Message Field */}
                    <div className="flex flex-col space-y-1.5">
                      <label htmlFor="message" className="text-sm font-bold text-primary">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={5}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 transition-all resize-none ${
                          errors.message
                            ? 'border-red-500 focus:ring-red-500/20'
                            : 'border-slate-200 focus:border-secondary focus:ring-secondary/20'
                        }`}
                        placeholder="How can we help your business grow?"
                        required
                      />
                      {errors.message && (
                        <p className="text-red-500 text-xs font-semibold">{errors.message}</p>
                      )}
                    </div>

                    {/* Submit Button */}
                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={!isSubmitting ? { scale: 1.02 } : {}}
                      whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                      className="w-full btn-gradient py-4 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <>
                          <FaSpinner className="animate-spin" size={16} /> Sending...
                        </>
                      ) : (
                        'Send Message'
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
