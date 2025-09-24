import React from "react";

export default function UserCard({ user }) {
    const { name, email, phone, website, address, company } = user;
    return (
        <article className="card">
            <h3 className="card__title">{name}</h3>
            <p><strong>Email:</strong> {email}</p>
            <p><strong>Phone:</strong> {phone}</p>
            <p><strong>Website:</strong> {website}</p>
            <p><strong>City:</strong> {address?.city}</p>
            <p><strong>Company:</strong> {company?.name}</p>
        </article>
    );
}
