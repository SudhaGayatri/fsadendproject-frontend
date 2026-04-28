import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { productService, uploadService } from '../../services/services'
import { Upload, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

const CATEGORIES = ['Sarees', 'Shawls', 'Kurtas', 'Dupattas', 'Stoles', 'Scarves', 'Bedsheets', 'Other']
const FABRICS = ['Cotton', 'Silk', 'Wool', 'Linen', 'Jute', 'Khadi', 'Polyester', 'Blended']
const REGIONS = ['Varanasi', 'Kanchipuram', 'Assam', 'Bengal', 'Rajasthan', 'Odisha', 'Kerala', 'Gujarat', 'Other']

export default function AddProduct() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    productName: '', description: '', category: '', price: '', stock: '',
    imageUrl: '', origin: '', fabricType: '', handmadeDetails: '',
  })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [preview, setPreview] = useState(null)

  const validate = () => {
    const e = {}
    if (!form.productName.trim()) e.productName = 'Product name is required'
    if (!form.category) e.category = 'Category is required'
    if (!form.price || isNaN(form.price) || Number(form.price) <= 0) e.price = 'Valid price required'
    if (!form.stock || isNaN(form.stock) || Number(form.stock) < 0) e.stock = 'Valid stock required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setPreview(URL.createObjectURL(file))
    setUploading(true)
    try {
      const res = await uploadService.uploadImage(file)
      setForm(f => ({ ...f, imageUrl: res.data.data }))
      toast.success('Image uploaded!')
    } catch { toast.error('Image upload failed') }
    finally { setUploading(false) }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      await productService.create({ ...form, price: Number(form.price), stock: Number(form.stock) })
      toast.success('Product submitted for approval!')
      navigate('/artisan/dashboard')
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create product')
    } finally {
      setLoading(false)
    }
  }

  const f = (field) => ({ value: form[field], onChange: (e) => setForm({ ...form, [field]: e.target.value }) })

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-gray-500 hover:text-handloom-saffron mb-6 transition-colors">
        <ArrowLeft size={18} /> Back
      </button>

      <div className="card p-8">
        <h1 className="font-display text-2xl font-bold text-gray-900 mb-6">Add New Product</h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Image Upload */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Product Image</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-handloom-saffron transition-colors">
              {preview ? (
                <img src={preview} alt="Preview" className="w-40 h-40 object-cover rounded-lg mx-auto mb-3" />
              ) : (
                <Upload size={40} className="mx-auto text-gray-400 mb-3" />
              )}
              <label className="cursor-pointer text-handloom-saffron hover:underline text-sm font-medium">
                {uploading ? 'Uploading...' : 'Click to upload image'}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Product Name *</label>
              <input type="text" className="input-field" placeholder="e.g. Banarasi Silk Saree" {...f('productName')} />
              {errors.productName && <p className="text-red-500 text-xs mt-1">{errors.productName}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Category *</label>
              <select className="input-field" {...f('category')}>
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Fabric Type</label>
              <select className="input-field" {...f('fabricType')}>
                <option value="">Select fabric</option>
                {FABRICS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Price (₹) *</label>
              <input type="number" className="input-field" placeholder="0.00" min="0" step="0.01" {...f('price')} />
              {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Stock *</label>
              <input type="number" className="input-field" placeholder="0" min="0" {...f('stock')} />
              {errors.stock && <p className="text-red-500 text-xs mt-1">{errors.stock}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1.5">Handloom Origin</label>
              <select className="input-field" {...f('origin')}>
                <option value="">Select region</option>
                {REGIONS.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Description</label>
            <textarea className="input-field resize-none" rows={3} placeholder="Describe your product..." {...f('description')} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1.5">Handmade Process Details</label>
            <textarea className="input-field resize-none" rows={3} placeholder="Describe the handmade process, techniques used..." {...f('handmadeDetails')} />
          </div>

          <div className="flex gap-4 pt-2">
            <button type="submit" disabled={loading || uploading} className="btn-primary flex-1 py-3">
              {loading ? 'Submitting...' : 'Submit for Approval'}
            </button>
            <button type="button" onClick={() => navigate(-1)} className="btn-outline px-6 py-3">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  )
}
