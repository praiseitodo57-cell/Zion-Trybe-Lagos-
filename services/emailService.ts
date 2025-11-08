
// This file configures and uses the EmailJS service to send real emails.
// You must create a free account at https://www.emailjs.com/ to get these credentials.

// Make sure to declare the emailjs global object if you are using TypeScript
declare const emailjs: {
  send: (
    serviceID: string,
    templateID: string,
    templateParams: Record<string, unknown>,
    publicKey: string
  ) => Promise<{ status: number; text: string }>;
};

// FIX: Add index signature to make the type compatible with Record<string, unknown>.
interface AppointmentData {
  [key: string]: string | undefined;
  name: string;
  email: string;
  phone?: string;
  date: string;
  message: string;
}

// FIX: Add index signature to make the type compatible with Record<string, unknown>.
interface ContactData {
  [key:string]: string | undefined;
  name: string;
  email: string;
  subject: string;
  message: string;
  interest?: string;
  department?: string;
}

const SERVICE_ID = 'service_qzu0tsv'; // Your Service ID from EmailJS
const APPOINTMENT_TEMPLATE_ID = 'template_dgvqler'; // Your Appointment Template ID

// --- ATTENTION: UPDATE THIS LINE ---
// The ID below is a placeholder. You MUST create a template for the Contact Form
// in your EmailJS dashboard and replace 'YOUR_CONTACT_TEMPLATE_ID' with its actual ID.
const CONTACT_TEMPLATE_ID = 'template_r60s9bf'; 

const PUBLIC_KEY = 'gt0FKRQDNOO_BcmPo'; // Your Public Key from EmailJS Account settings

/**
 * Sends an appointment request email using EmailJS.
 * @param data The form data from the appointment page.
 * @returns A promise that resolves to a success or failure response.
 */
export const sendAppointmentEmail = async (data: AppointmentData): Promise<{ success: boolean; message: string }> => {
  if (!SERVICE_ID.startsWith('service_') || !APPOINTMENT_TEMPLATE_ID.startsWith('template_') || !PUBLIC_KEY) {
     return { success: false, message: 'EmailJS is not configured. Please add your credentials in services/emailService.ts' };
  }
  
  // Simplified template params to match form field names directly.
  // This makes configuring the EmailJS template more intuitive.
  const templateParams = {
    name: data.name,
    email: data.email,
    phone: data.phone,
    date: data.date,
    message: data.message,
  };

  try {
    await emailjs.send(SERVICE_ID, APPOINTMENT_TEMPLATE_ID, templateParams, PUBLIC_KEY);
    return { success: true, message: 'Appointment request sent successfully!' };
  } catch (error: any) {
    console.error('--- EMAILJS SENDING FAILED (APPOINTMENT) ---');
    console.error('This is likely an issue with your EmailJS account configuration, not the code.');
    console.error('Please check the following in your EmailJS dashboard:');
    console.error('1. Are the Service ID, Template ID, and Public Key correct?');
    console.error('2. Do the template variables (e.g., {{name}}, {{email}}, {{message}}) EXACTLY match the new, simplified parameters?');
    console.error('3. Is this website\'s URL added to the "Allowed Origins" list for your service?');
    console.error('Detailed Error from EmailJS:', error.text || 'No additional details were provided.');
    console.error('--- END OF EMAILJS ERROR ---');
    return { success: false, message: 'Failed to send email. Check the developer console (F12) for detailed error information.' };
  }
};

// ===================================================================================
//
//   HOW TO SET UP YOUR CONTACT FORM EMAIL TEMPLATE (v2 - WITH WORKFORCE SIGN-UP)
//
// ===================================================================================
// The styling and content of your email is controlled entirely by the EmailJS template.
// This code now sends the following variables: 
// {{name}}, {{email}}, {{subject}}, {{message}}, {{interest}}, {{department}}
//
// To set up your template correctly, follow these steps:
//
// 1. **Log in to your EmailJS account.**
//
// 2. **Go to your Contact Template:**
//    - Go to "Email Templates".
//    - Click on your contact template (ID: `template_r60s9bf`).
//
// 3. **Update the Template Content:**
//    - Open the template and go to the "Content" tab.
//    - **Delete the existing content.**
//    - **Copy and paste the following HTML block EXACTLY as it is.** This version uses
//      inline styles and supports the new department sign-up fields.
//
//      --------------------------------------------------------------------------
//      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
//          <h2 style="color: #6a040f;">New Message from your Website: {{interest}}</h2>
//          <p>You have received a new message from your website contact form.</p>
//          <hr style="border: none; border-top: 1px solid #eee;">
//          <p><strong>From:</strong> {{name}}</p>
//          <p><strong>Email:</strong> <a href="mailto:{{email}}">{{email}}</a></p>
//          
//          <!-- This part shows department info ONLY if it's a sign-up -->
//          {{#if department}}
//          <p style="background-color:#fffbe6; border:1px solid #ffea8a; padding:10px; border-radius:4px;">
//              <strong>Department Interest:</strong> {{department}}
//          </p>
//          {{/if}}
//
//          <p><strong>Subject:</strong> {{subject}}</p>
//          <p><strong>Message:</strong></p>
//          <div style="background-color: #f8f7f4; border-left: 4px solid #ffba08; padding: 15px; margin-top: 5px;">
//              <p style="margin: 0; font-size: 14px; color: #333;">
//                  {{message}}
//              </p>
//          </div>
//      </div>
//      --------------------------------------------------------------------------
//
// 4. **Update the Template Settings:**
//    - Go to the "Settings" tab for your template.
//    - **Subject Line:** Set this to `New Website Message: {{subject}}`.
//    - **Reply-To:** Set this to `{{email}}`. This is important so you can reply directly
//      to the person who contacted you from your inbox.
//
// 5. **(IMPORTANT) Set the Recipient Email Address:**
//    - To make sure these emails go to the right person (like the workforce pastor):
//    - Go to "Email Services" on the left menu.
//    - Click on your service (the one with ID `service_qzu0tsv`).
//    - In the "Service ID" box, you will see a setting for `To Email`. Change this
//      to the email address where you want to receive these notifications.
//
// 6. **Save Your Changes:**
//    - Click "Save" on both the service and the template to apply your changes.
//
// ===================================================================================

/**
 * Sends a contact form submission email using EmailJS.
 * @param data The form data from the contact page.
 * @returns A promise that resolves to a success or failure response.
 */
export const sendContactEmail = async (data: ContactData): Promise<{ success: boolean; message: string }> => {
  const isConfigured = SERVICE_ID.startsWith('service_') && CONTACT_TEMPLATE_ID.startsWith('template_') && PUBLIC_KEY;

  if (!isConfigured) {
    // If not configured, simulate a successful submission for a better developer experience.
    console.warn("--- CONTACT FORM SIMULATION ---");
    console.warn("EmailJS is not configured for the contact form. Simulating a successful submission.");
    console.warn("To send real emails, create a new template in EmailJS for your contact form, then update 'CONTACT_TEMPLATE_ID' in services/emailService.ts.");
    console.warn("Submitted data:", data);
    console.warn("--- END OF SIMULATION ---");
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000)); 
    
    return { success: true, message: 'Your message has been sent successfully! (Simulated)' };
  }
  
  const templateParams = {
    name: data.name,
    email: data.email,
    subject: data.subject,
    message: data.message,
    interest: data.interest,
    department: data.department,
  };

  try {
    await emailjs.send(SERVICE_ID, CONTACT_TEMPLATE_ID, templateParams, PUBLIC_KEY);
    return { success: true, message: 'Your message has been sent successfully!' };
  } catch (error: any) {
    console.error('--- EMAILJS SENDING FAILED (CONTACT) ---');
    console.error('This is likely an issue with your EmailJS account configuration, not the code.');
    console.error('Please check the following in your EmailJS dashboard:');
    console.error(`1. Is the Contact Template ID ('${CONTACT_TEMPLATE_ID}') correct and does the template exist?`);
    console.error('2. Do the template variables (e.g. {{name}}, {{email}}, {{department}}) EXACTLY match the parameters? See the instructions in emailService.ts.');
    console.error('3. Is this website\'s URL added to the "Allowed Origins" list for your service?');
    console.error('Detailed Error from EmailJS:', error.text || 'No additional details were provided.');
    console.error('--- END OF EMAILJS ERROR ---');
    return { success: false, message: 'Failed to send message. Check the developer console (F12) for detailed error information.' };
  }
};