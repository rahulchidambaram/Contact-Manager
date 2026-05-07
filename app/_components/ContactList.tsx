import { ContactType } from "../_types/contact";
import { FiEdit } from "react-icons/fi";
import Link from "next/link";
import DeleteButton from "./DeleteButton";
import { deleteContactAction } from "../actions/contact";

const ContactList = ({ contacts }: { contacts: ContactType[] }) => {
  return (
    <div className="space-y-4">
      {contacts.map((contact) => (
        <div key={contact.id} className="flex bg-white p-4 rounded shadow">
          <div className="flex-1">
            <h2 className="text-xl font-bold mb-1">{contact.name}</h2>
            <p className="text-gray-600">{contact.email}</p>
          </div>
          <div className="flex items-center self-center gap-3">
            <Link
              href={`/contact/edit/${contact.id}`}
              className="flex items-center gap-1 border border-blue-600 px-3 py-1 rounded hover:bg-blue-100"
            >
              <FiEdit className="text-blue-600" />
              Edit
            </Link>
            <DeleteButton action={deleteContactAction} contact={contact} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContactList;
