import React from 'react'
import { useTracker } from 'meteor/react-meteor-data';
import { ContactsCollection } from '../api/ContactsCollection';

function ContactList() {
 
  const contacts = useTracker(() => {
    return ContactsCollection.find({}).fetch()
  });


  return (
    <>
        <div>Contact List</div>
        <ul>
            {contacts.map((contact, index) => (
                <li key={index}> {contact.name} - {contact.email}</li>
            ))}
        </ul>
    </>
  )
}

export default ContactList