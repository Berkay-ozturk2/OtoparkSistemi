using CommunityToolkit.Mvvm.ComponentModel;
using CommunityToolkit.Mvvm.Input;
using OtoparkSistemi.Desktop.Controls;

namespace OtoparkSistemi.Desktop.ViewModels;

public partial class ThemePreviewViewModel : ObservableObject
{
    private BadgeStatus _previewStatus = BadgeStatus.PendingReview;

    public IReadOnlyList<string> ParkingLots { get; } =
        ["Gazi Üniversitesi Otoparkı", "Merkez Katlı Otopark"];

    public IReadOnlyList<PreviewParkingSpace> Spaces { get; } =
    [
        new("A01", "A Bölgesi", BadgeStatus.Free),
        new("A02", "A Bölgesi", BadgeStatus.Occupied),
        new("A03", "A Bölgesi", BadgeStatus.Disabled),
        new("B01", "B Bölgesi", BadgeStatus.PendingReview),
        new("B02", "B Bölgesi", BadgeStatus.Occupied),
        new("B03", "B Bölgesi", BadgeStatus.Free)
    ];

    public BadgeStatus PreviewStatus
    {
        get => _previewStatus;
        private set => SetProperty(ref _previewStatus, value);
    }

    [RelayCommand]
    private void SetPreviewStatus(BadgeStatus status) => PreviewStatus = status;
}

public sealed record PreviewParkingSpace(string Code, string Zone, BadgeStatus Status);
