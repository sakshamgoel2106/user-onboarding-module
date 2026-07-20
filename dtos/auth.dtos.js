export class AuthrequestDTO {
    constructor(data) {
        this.email = data.email ? data.email.trim().toLowerCase() : null;
        this.password = data.password || null;
    }

    validate() {
        if (!this.email || !this.password) {
            throw new Error("All fields are required");
        }

        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!emailRegex.test(this.email)) {
            throw new Error("Invalid email");
        }

        if (this.password.length < 6) {
            throw new Error('Password must be at least 6 characters');
        }
    }
}

export class AuthresponseDTO {
    constructor(user) {
        this.id = user.id;
        this.email = user.email;
        this.createdAt = user.createdAt;
        this.updatedAt = user.updatedAt;
        this.role = user.role;
        
    }
}