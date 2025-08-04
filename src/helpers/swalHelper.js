import Swal from 'sweetalert2';

export const confirmLogout = () => {
  return Swal.fire({
    title: 'Logout?',
    text: 'Apakah Anda yakin ingin logout?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Ya, Logout',
    cancelButtonText: 'Batal',
  });
};

export const confirmDelete = (nama) => {
  return Swal.fire({
    title: `Hapus data ${nama}?`,
    text: 'Data akan dihapus permanen!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Ya, Hapus',
    cancelButtonText: 'Batal',
  });
};

export const confirmSaveChanges = () => {
  return Swal.fire({
    title: 'Simpan perubahan?',
    text: 'Pastikan data sudah benar.',
    icon: 'question',
    showCancelButton: true,
    confirmButtonText: 'Simpan',
    cancelButtonText: 'Batal',
  });
};
