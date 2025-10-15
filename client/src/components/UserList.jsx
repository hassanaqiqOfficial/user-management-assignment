import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

const fetchUsers = async () => {
  const { data } = await axios.get('http://localhost:5000/users');
  return data;
};

const addUser = async (newUser) => {
  const { data } = await axios.post('http://localhost:5000/users', newUser);
  return data;
};

const updateUser = async (updatedUser) => {
  const { data } = await axios.put(`http://localhost:5000/users/${updatedUser.id}`, updatedUser);
  return data;
};

const deleteUser = async (userId) => {
  await axios.delete(`http://localhost:5000/users/${userId}`);
};

const UserList = () => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({ name: '', email: '', contact: '', address: '' });
  const [editingUserId, setEditingUserId] = useState(null);
  const [editingUserData, setEditingUserData] = useState({});

  const { data: users, error, isLoading } = useQuery({
    queryKey: ['users'],
    queryFn: fetchUsers,
  });

  const addUserMutation = useMutation({
    mutationFn: addUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setFormData({ name: '', email: '', contact: '', address: '' });
    },
  });

  const updateUserMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
      setEditingUserId(null);
    },
  });

  const deleteUserMutation = useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['users'] });
    },
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({ ...prevState, [name]: value }));
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    addUserMutation.mutate(formData);
  };

  const handleDelete = (userId) => {
    deleteUserMutation.mutate(userId);
  };

  const handleEdit = (user) => {
    setEditingUserId(user.id);
    setEditingUserData(user);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    updateUserMutation.mutate(editingUserData);
  };

  const handleEditingInputChange = (e) => {
    const { name, value } = e.target;
    setEditingUserData(prevState => ({ ...prevState, [name]: value }));
  };

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error fetching users</div>;

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">User Management</h1>

      <form onSubmit={handleAddUser} className="mb-4">
        <input type="text" name="name" value={formData.name} onChange={handleInputChange} placeholder="Name" className="border p-2 mr-2" />
        <input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Email" className="border p-2 mr-2" />
        <input type="text" name="contact" value={formData.contact} onChange={handleInputChange} placeholder="Contact" className="border p-2 mr-2" />
        <input type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="Address" className="border p-2 mr-2" />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Add User</button>
      </form>

      <table className="min-w-full bg-white">
        <thead>
          <tr>
            <th className="py-2 px-4 border-b">Name</th>
            <th className="py-2 px-4 border-b">Email</th>
            <th className="py-2 px-4 border-b">Contact</th>
            <th className="py-2 px-4 border-b">Address</th>
            <th className="py-2 px-4 border-b">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(user => (
            <tr key={user.id}>
              {editingUserId === user.id ? (
                <>
                  <td className="py-2 px-4 border-b"><input type="text" name="name" value={editingUserData.name} onChange={handleEditingInputChange} className="border p-1" /></td>
                  <td className="py-2 px-4 border-b"><input type="email" name="email" value={editingUserData.email} onChange={handleEditingInputChange} className="border p-1" /></td>
                  <td className="py-2 px-4 border-b"><input type="text" name="contact" value={editingUserData.contact} onChange={handleEditingInputChange} className="border p-1" /></td>
                  <td className="py-2 px-4 border-b"><input type="text" name="address" value={editingUserData.address} onChange={handleEditingInputChange} className="border p-1" /></td>
                  <td className="py-2 px-4 border-b">
                    <button onClick={handleUpdate} className="bg-green-500 text-white px-2 py-1 rounded mr-2">Save</button>
                    <button onClick={() => setEditingUserId(null)} className="bg-gray-500 text-white px-2 py-1 rounded">Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td className="py-2 px-4 border-b">{user.name}</td>
                  <td className="py-2 px-4 border-b">{user.email}</td>
                  <td className="py-2 px-4 border-b">{user.contact}</td>
                  <td className="py-2 px-4 border-b">{user.address}</td>
                  <td className="py-2 px-4 border-b">
                    <button onClick={() => handleEdit(user)} className="bg-blue-500 text-white px-2 py-1 rounded mr-2">Edit</button>
                    <button onClick={() => handleDelete(user.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserList;
