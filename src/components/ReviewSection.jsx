import { Star } from 'lucide-react'
import { useState } from 'react'
import { reviewService } from '../services/services'
import { useSelector } from 'react-redux'
import toast from 'react-hot-toast'

export default function ReviewSection({ productId, reviews, onReviewAdded }) {
  const { isAuthenticated, user } = useSelector((s) => s.auth)
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await reviewService.add({ productId, rating, comment })
      toast.success('Review submitted!')
      setComment('')
      setRating(5)
      onReviewAdded?.()
    } catch {
      toast.error('Failed to submit review')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-900">Customer Reviews</h3>

      {isAuthenticated && user?.role === 'BUYER' && (
        <form onSubmit={handleSubmit} className="bg-gray-50 rounded-xl p-5 space-y-4">
          <h4 className="font-medium text-gray-800">Write a Review</h4>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((s) => (
              <button key={s} type="button" onClick={() => setRating(s)}>
                <Star size={24} className={s <= rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'} />
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your experience..."
            className="input-field resize-none"
            rows={3}
          />
          <button type="submit" disabled={submitting} className="btn-primary text-sm py-2">
            {submitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      )}

      <div className="space-y-4">
        {reviews.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No reviews yet. Be the first to review!</p>
        ) : (
          reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-800">{review.buyer?.name || 'Anonymous'}</span>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className={s <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-200'} />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 text-sm">{review.comment}</p>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
