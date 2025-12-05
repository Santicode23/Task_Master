import { transporter } from "../config/nodemailer"

interface IEmail {
    email: string
    name: string
    token: string
}

export class AuthEmail {
    static sendConfirmationEmail = async ( user : IEmail) => {
        const info = await transporter.sendMail({
            from: 'TASKMASTER <admin@TaskMaster.com>',
            to: user.email,
            subject: 'TASKMASTER - Confirma tu cuenta',
            text: 'TASKMASTER - Confirma tu cuenta',
            html: `<p>HOLA : ${user.name}, has creado tu cuenta en TASKMASTER, ya casi hemos termiando
            , confirma tu cuenta para continuar</p>
                <p>Visita el siguiente enlace:</p>
                <a href="${process.env.FRONTEND_URL}/auth/confirm-account">CONFIRMAR CUENTA</a>
                <p>E ingresa el codigo: <b>${user.token}</b> </p>
                <p> Este token expira en 10 minutos</p>
            `
        })
    }

    static sendPasswordResetToken = async ( user : IEmail) => {
        const info = await transporter.sendMail({
            from: 'TASKMASTER <admin@TaskMaster.com>',
            to: user.email,
            subject: 'TASKMASTER - Reestablece tu password',
            text: 'TASKMASTER - Reestablece tu password',
            html: `<p>HOLA : ${user.name}, has solicitado reestablecer tu password.</p>
                <p>Visita el siguiente enlace:</p>
                <a href="${process.env.FRONTEND_URL}/auth/new-password">Reestablecer Password</a>
                <p>E ingresa el codigo: <b>${user.token}</b> </p>
                <p> Este token expira en 10 minutos</p>
            `
        })
    }
}