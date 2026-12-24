import { apiSlice } from "@/redux/services/api-slice";

export type Contact = {
  id: string;
  userId: string;
  name: string;
  phoneNumber: string;
  email: string | null;
  relationship: string | null;
  createdAt: string;
};

export type CreateContactDto = {
  name: string;
  phoneNumber: string;
  email?: string;
  relationship?: string;
};

export const contactsApi = apiSlice.injectEndpoints({
  overrideExisting: true,
  endpoints: (builder) => ({
    getContacts: builder.query<Contact[], void>({
      query: () => "/contacts",
      transformResponse: (response: { data: Contact[] }) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: "Contacts" as const, id })),
              { type: "Contacts", id: "LIST" },
            ]
          : [{ type: "Contacts", id: "LIST" }],
    }),

    createContact: builder.mutation<Contact, CreateContactDto>({
      query: (body) => ({
        url: "/contacts",
        method: "POST",
        body,
      }),
      transformResponse: (response: { data: Contact }) => response.data,
      invalidatesTags: [{ type: "Contacts", id: "LIST" }],
    }),

    deleteContact: builder.mutation<{ message: string }, string>({
      query: (contactId) => ({
        url: `/contacts/${contactId}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, contactId) => [
        { type: "Contacts", id: contactId },
        { type: "Contacts", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetContactsQuery,
  useCreateContactMutation,
  useDeleteContactMutation,
} = contactsApi;
