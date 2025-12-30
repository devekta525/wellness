import bcrypt from "bcryptjs"

export default async function (password, thisPassword) {
    return await bcrypt.compare(password, thisPassword)

}