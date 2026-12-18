import { SubmitEventHandler, useState } from 'react';
import Layout from '@/components/Layout';
import emailjs from '@emailjs/browser';
import { ThemeProvider } from '@/components/ThemeContext';

interface ContactFormData {
    email: string;
    subject: string;
    message: string;
}

function Contact() {

    //EmailJS keys and ids
    const emailJsPubKey = import.meta.env.PUBLIC_EMAILJS_PUBLIC_KEY;
    const emailJsServiceID = import.meta.env.PUBLIC_EMAILJS_SERVICE_ID;
    const emailJsTemplateID = import.meta.env.PUBLIC_EMAILJS_TEMPLATE_ID;

    const [isSending, setIsSending] = useState(false);
    const [messageStatus, setMessageStatus] = useState('');

    //EmailJS Service call 
    const sendEmail: SubmitEventHandler<HTMLFormElement> = (event) => {
        event.preventDefault();
        const form = event.target as HTMLFormElement;
        // const form = event.currentTarget;
        const formData = new FormData(form);

        setIsSending(true);
        setMessageStatus("");

        const data: ContactFormData = {
            email: formData.get('email') as string,
            subject: formData.get('subject') as string,
            message: formData.get('message') as string,
        };
        try {
            const response = emailjs.send(
                emailJsServiceID,
                emailJsTemplateID,
                {
                    user_email: data.email,
                    subject: data.subject,
                    message: data.message
                },
                {
                    publicKey: emailJsPubKey,
                }

            );
            console.log('EmailJS environment check:', {
                publicKey: !!emailJsPubKey,
                serviceID: !!emailJsServiceID,
                templateID: !!emailJsTemplateID,
                mode: import.meta.env.MODE,
            });
            console.log("SUCESS!" + emailJsPubKey + " " + emailJsServiceID + " " + emailJsTemplateID, response, response);
            setMessageStatus('Your message has been sent successfully. Thank you!');
            alert("Email sent successfully");
            form.reset();
        } catch (err) {
            console.error('FAILED...', err);
            setMessageStatus('Sorry, something went wrong. Please try again later.');
            alert('Failed to send email');
        };
    }
    return (
        <ThemeProvider>
            <Layout>
                <main className="sudoku-app" style={{ width: '100%', padding: '6rem 2rem 6rem', maxWidth: '1000px', textAlign: 'left', flex: '1 0 auto' }}>
                    <h1 className="text-3xl font-bold text-center mt-6 mb-6 dark:text-white">Contact</h1>

                    <section className='mb-8'>
                        <p style={{ marginTop: '0.5rem', marginBottom: "0.5rem", fontSize: '1rem' }}
                            className="text-gray-500 dark:text-gray-400 text-center max-w-2xl mx-auto">
                            We'd love to hear from you! Whether you have a
                            question about Sudoku, want to share feedback,
                            or have an idea for improving SudokuPlays,
                            feel free to get in touch.
                        </p>
                    </section>

                    {/* Two-column layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 lg:gap-6 items-start">

                        {/* Contact Form - First on mobile and left on desktop */}
                        <section className="order-1 border border-gray-200 dark:border-gray-700 rounded-xl p-4 sm:p-7 shadow-sm">

                            <h2 className="text-2xl font-semibold mb-3 dark:text-white text-center">
                                Send Us a Message
                            </h2>

                            <p className="text-gray-600 dark:text-gray-400 text-sm text-center mb-7">
                                Fill out the form and let us know how we can help.
                            </p>

                            <form
                                id="contact-form"
                                onSubmit={sendEmail}
                                className="flex flex-col gap-5 text-left"
                            >
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="email"
                                        className="font-medium dark:text-gray-200">
                                        Your Email Address
                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        required
                                        className="w-full border-2 border-gray-300 dark:border-gray-600
                                    rounded-md p-3 dark:bg-gray-800 dark:text-gray-200"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label htmlFor="subject"
                                        className="font-medium dark:text-gray-200">
                                        Subject
                                    </label>

                                    <input
                                        type="text"
                                        id="subject"
                                        name="subject"
                                        placeholder="What would you like to discuss?"
                                        required
                                        maxLength={120}
                                        className="w-full border-2 border-gray-300 dark:border-gray-600
                                    rounded-md p-3 dark:bg-gray-800 dark:text-gray-200"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label htmlFor="message"
                                        className="font-medium dark:text-gray-200">
                                        Your Message
                                    </label>

                                    <textarea
                                        id="message"
                                        name="message"
                                        placeholder="Write your message here..."
                                        rows={7}
                                        required
                                        maxLength={5000}
                                        className="w-full border-2 border-gray-300 dark:border-gray-600
                                    rounded-md p-3 dark:bg-gray-800 dark:text-gray-200 resize-y"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSending}
                                    className="new-game-btn mt-2 disabled:opacity-60 disabled:cursor-not-allowed"
                                >
                                    {isSending ? 'Sending...' : 'Send Message'}
                                </button>

                                {messageStatus && (
                                    <p
                                        aria-live="polite"
                                        className="text-sm text-center text-gray-600 dark:text-gray-300"
                                    >
                                        {messageStatus}
                                    </p>
                                )}
                            </form>
                        </section>

                        {/* Supporting Content - Right on desktop, below form on mobile */}
                        <aside className="order-2 flex flex-col gap-6">
                            <div className='max-h-[500px] overflow-y-auto border border-gray-200 rounded-xl
                             dark:border-gray-700 p-6 shadow-md space-y-4'>
                                {/* Introduction */}
                                <section className="text-center">
                                    <h2 className="text-2xl font-semibold mb-3 dark:text-white">
                                        We'd Love to Hear From You!
                                    </h2>

                                    <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                                        Your feedback helps us make SudokuPlays
                                        better. Whether you have a question,
                                        encounter an issue, or want to share a
                                        new idea, we're always happy to hear
                                        from our visitors.
                                    </p>
                                </section>

                                {/* Contact Categories */}
                                <section>
                                    <h2 className="text-xl font-semibold mb-4 dark:text-white text-center">
                                        How Can We Help?
                                    </h2>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">

                                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-center">
                                            <h3 className="font-semibold mb-2 dark:text-white">
                                                General Questions
                                            </h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                Questions about SudokuPlays,
                                                game features, or how to play.
                                            </p>
                                        </div>

                                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-center">
                                            <h3 className="font-semibold mb-2 dark:text-white">
                                                Report a Problem
                                            </h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                Let us know about technical
                                                issues or unexpected game behavior.
                                            </p>
                                        </div>

                                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-center">
                                            <h3 className="font-semibold mb-2 dark:text-white">
                                                Suggestions
                                            </h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                Share ideas for new Sudoku
                                                variations and features.
                                            </p>
                                        </div>

                                        <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-3 text-center">
                                            <h3 className="font-semibold mb-2 dark:text-white">
                                                Feedback
                                            </h3>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                                                Tell us about your experience
                                                and how we can improve.
                                            </p>
                                        </div>

                                    </div>
                                </section>

                                {/* Bug Report Guidance */}
                                <section>
                                    <h2 className="text-xl font-semibold mb-3 dark:text-white text-center">
                                        Reporting a Game Issue
                                    </h2>

                                    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-3">
                                        Having trouble with a Sudoku game?
                                        Including the following details can
                                        help us investigate:
                                    </p>

                                    <ul className="list-disc pl-6 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                                        <li>The Sudoku game or variation.</li>
                                        <li>The difficulty level selected.</li>
                                        <li>Your device and browser.</li>
                                        <li>A description of the problem.</li>
                                    </ul>
                                </section>
                            </div>

                            {/* Useful Resources */}
                            <section className=" pt-1 text-center">
                                <h2 className="text-xl font-semibold mb-3 dark:text-white">
                                    Explore Our Sudoku Resources
                                </h2>

                                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                                    Looking for help or ways to improve
                                    your solving skills? Explore our
                                    guides and resources.
                                </p>

                                <div className="flex flex-wrap justify-center gap-x-5 gap-y-3">
                                    <a href="/guide/"
                                        className="text-sky-600 dark:text-sky-400 hover:underline">
                                        Sudoku Guide
                                    </a>

                                    <a href="/tips/"
                                        className="text-sky-600 dark:text-sky-400 hover:underline">
                                        Sudoku Tips
                                    </a>

                                    <a href="/faq/"
                                        className="text-sky-600 dark:text-sky-400 hover:underline">
                                        FAQ
                                    </a>
                                </div>
                            </section>

                        </aside>
                    </div>

                </main>
            </Layout>
        </ThemeProvider>
    );
};

export default Contact;

