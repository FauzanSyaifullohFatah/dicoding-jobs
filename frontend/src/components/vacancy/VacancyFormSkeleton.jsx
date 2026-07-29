export default function VacancyFormSkeleton() {
  return (
    <div className="vacancy-form-skeleton">
      <div className="inp-group">
        <span className="label-skeleton"></span>
        <span className="input-skeleton"></span>
        <span className="helper-skeleton"></span>
      </div>

      <div className="inp-group">
        <span className="label-skeleton"></span>
        <span className="input-skeleton"></span>
      </div>

      <div className="inp-group">
        <span className="label-skeleton"></span>

        <div className="radio-skeleton">
          <span className="circle"></span>
          <span className="radio-label"></span>
        </div>

        <div className="radio-skeleton">
          <span className="circle"></span>
          <span className="radio-label"></span>
        </div>

        <div className="radio-skeleton">
          <span className="circle"></span>
          <span className="radio-label"></span>
        </div>
        
        <div className="radio-skeleton">
          <span className="circle"></span>
          <span className="radio-label"></span>
        </div>
      </div>
    </div>
  )
}