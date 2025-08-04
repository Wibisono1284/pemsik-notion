const ProgressBar = ({ value }) => {
  return (
    <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
      <div
        className="bg-green-500 h-5 transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
};

export default ProgressBar;
