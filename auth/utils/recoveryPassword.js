const nodemailer = require("nodemailer");
//const { enviarCorreoOrden } = require("./proximoVencer");
require("dotenv").config();

const port = process.env.SMTP_PORT;
const host = process.env.SMTP_HOST;
const user = process.env.SMTP_USER;
const password = process.env.SMTP_PASSWORD;

// Crea un transporte SMTP con la configuración de tu servidor de correo empresarial
const transporter = nodemailer.createTransport({
  host: host,
  port: port,
  secure: true,
  auth: {
    user: user,
    pass: password,
  },
  tls: {
    // Esto asegura que `nodemailer` use tu certificado de seguridad
    rejectUnauthorized: false,
  },
});

// Funcion Enviar Correo
function enviarCorreoPasswordRecovery(dataCorreo) {
  try {
    //______________________________________________________________________
    // Plantillas de correo HTML

    const html = `<div
      style="
        font-family: 'Roboto', sans-serif;
        line-height: 1.6;
        max-width: 600px;
        margin: 0 auto;
        padding: 40px 20px;
        background-color: #f7f5fc;
      "
    >
      <!-- Encabezado -->
      <div style="text-align: center; margin-bottom: 40px">
        <h1
          style="
            color: #253069;
            font-size: 32px;
            font-weight: 700;
            margin: 0 0 10px 0;
          "
        >
          Recuperación de Contraseña
        </h1>
        <p style="color: #6f7eb1; font-size: 16px; margin: 0">
          Hemos recibido una solicitud para restablecer su contraseña
        </p>
      </div>

      <!-- Mensaje principal -->
      <div
        style="
          background: white;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
        "
      >
        <div>
          <p
            style="
              color: #2b3674;
              font-size: 18px;
              font-weight: 700;
              margin: 0 0 5px 0;
            "
          >
            Estimado(a) ${dataCorreo.nombreCliente},
          </p>
          <p style="color: #707eae; font-size: 14px; margin: 0 0 20px 0">
            Hemos recibido una solicitud para restablecer la contraseña de su
            cuenta. Si usted no ha realizado esta solicitud, puede ignorar este
            mensaje.
          </p>

          <!-- Botón de Recuperación -->
          <div style="text-align: center; margin: 30px 0">
            <a
              href="${dataCorreo.resetLink}"
              style="
                background-color: #253069;
                color: white;
                padding: 12px 30px;
                text-decoration: none;
                border-radius: 10px;
                font-weight: 600;
                display: inline-block;
                margin-bottom: 15px;
              "
            >
              Restablecer Contraseña
            </a>
            <p style="color: #707eae; font-size: 14px; margin: 15px 0 0 0">
              ¿No funciona el botón? Copie y pegue el siguiente enlace en su
              navegador:
              <br />
              <a
                href="${dataCorreo.resetLink}"
                style="color: #253069; word-break: break-all"
              >
                ${dataCorreo.resetLink}
              </a>
            </p>
          </div>
        </div>
      </div>

      <!-- Nota de seguridad -->
      <div
        style="
          background: white;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
          text-align: center;
        "
      >
        <p style="color: #707eae; font-size: 14px; margin: 0">
          Por su seguridad, este enlace expirará en 24 horas. Si no solicitó
          restablecer su contraseña, le recomendamos que revise la seguridad de
          su cuenta.
        </p>
      </div>

      <!-- Pie de página -->
      <div style="text-align: center">
        <p style="color: #707eae; font-size: 12px; margin: 0">
          Este es un mensaje automático. Por favor, no responda a este correo.
          <br />
          Si necesita ayuda, contacte a nuestro equipo de soporte.
        </p>
        <p style="color: #707eae; font-size: 12px; margin: 10px 0 0 0">
          © 2024 Interaktiva. Todos los derechos reservados.
        </p>
      </div>
    </div>`;

    // datos de Email
    const mailOptions = {
      from: `"Interaktiva" <${user}>`,
      to: [dataCorreo.email, "soporte.it@electronika.info"], //to,
      subject: `Interactiva: Recuperación de Contraseña`, //subject,
      text: "Recuperación de Contraseña",
      html: html,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return console.log(`_____Error al enviar el correo: ${error}`);
      }
      console.log(`_____SEND_EMAIL_STATUS: ${info.response}`);
    });
  } catch (error) {
    console.error(`_____ERROR_SEND_MAIL: ${error.message}`, error.stack);
  }
}

// Funcion Confirmar Correo
function enviarCorreoPasswordConfirmed(dataCorreo) {
  try {
    //______________________________________________________________________
    // Plantillas de correo HTML

    const html = `
    <div
      style="
        font-family: 'Roboto', sans-serif;
        line-height: 1.6;
        max-width: 600px;
        margin: 0 auto;
        padding: 40px 20px;
        background-color: #f7f5fc;
      "
    >
      <!-- Encabezado -->
      <div style="text-align: center; margin-bottom: 40px">
        <h1
          style="
            color: #253069;
            font-size: 32px;
            font-weight: 700;
            margin: 0 0 10px 0;
          "
        >
          Contraseña Actualizada
        </h1>
        <p style="color: #6f7eb1; font-size: 16px; margin: 0">
          Tu contraseña ha sido cambiada exitosamente
        </p>
      </div>

      <!-- Mensaje principal -->
      <div
        style="
          background: white;
          border-radius: 20px;
          padding: 30px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
        "
      >
        <div>
          <p
            style="
              color: #2b3674;
              font-size: 18px;
              font-weight: 700;
              margin: 0 0 5px 0;
            "
          >
            Estimado(a) ${dataCorreo.nombreCliente},
          </p>
          <p style="color: #707eae; font-size: 14px; margin: 0 0 20px 0">
            Te confirmamos que la contraseña de tu cuenta en Viturno ha sido actualizada correctamente. Ya puedes acceder a tu cuenta con tu nueva contraseña.
          </p>
          
          <!-- Botón de Inicio de Sesión -->
          <div style="text-align: center; margin: 30px 0;">
            <a
              href="https://${dataCorreo.empresa}.interaktiva.co/viturno"
              style="
                background-color: #253069;
                color: white;
                padding: 12px 30px;
                text-decoration: none;
                border-radius: 10px;
                font-weight: 600;
                display: inline-block;
              "
            >
              Iniciar Sesión
            </a>
          </div>
        </div>
      </div>

      <!-- Nota de seguridad -->
      <div
        style="
          background: white;
          border-radius: 20px;
          padding: 20px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
          margin-bottom: 20px;
          text-align: center;
        "
      >
        <p style="color: #707eae; font-size: 14px; margin: 0">
          Si no realizaste este cambio de contraseña, por favor contacta inmediatamente 
          con nuestro equipo de soporte para proteger tu cuenta.
        </p>
      </div>

      <!-- Pie de página -->
      <div style="text-align: center">
        <p style="color: #707eae; font-size: 12px; margin: 0">
          Este es un mensaje automático. Por favor, no responda a este correo.
          <br />
          Si necesitas ayuda, contacta a nuestro equipo de soporte en support@viturno.com
        </p>
        <p style="color: #707eae; font-size: 12px; margin: 10px 0 0 0">
          © 2024 Viturno. Todos los derechos reservados.
        </p>
      </div>
    </div>
  `;

    // datos de Email
    const mailOptions = {
      from: `"Interaktiva" <${user}>`,
      to: [dataCorreo.email, "soporte.it@electronika.info"], //to,
      subject: `Interactiva: Recuperación de Contraseña`, //subject,
      text: "Recuperación de Contraseña",
      html: html,
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        return console.log(`_____Error al enviar el correo: ${error}`);
      }
      console.log(`_____SEND_EMAIL_STATUS: ${info.response}`);
    });
  } catch (error) {
    console.error(`_____ERROR_SEND_MAIL: ${error.message}`, error.stack);
  }
}
module.exports = { enviarCorreoPasswordRecovery,  enviarCorreoPasswordConfirmed };
